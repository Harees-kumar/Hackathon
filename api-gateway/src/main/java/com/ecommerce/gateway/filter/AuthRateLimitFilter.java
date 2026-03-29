package com.ecommerce.gateway.filter;

import org.springframework.core.Ordered;
import org.springframework.core.annotation.Order;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.io.IOException;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.atomic.AtomicInteger;

@Component
@Order(Ordered.HIGHEST_PRECEDENCE)
public class AuthRateLimitFilter extends OncePerRequestFilter {

    private final ConcurrentHashMap<String, AtomicInteger> requestCounts = new ConcurrentHashMap<>();
    private final ConcurrentHashMap<String, Long> requestTimestamps = new ConcurrentHashMap<>();
    private static final int MAX_REQUESTS_PER_MINUTE = 20;

    @Override
    protected void doFilterInternal(HttpServletRequest request, HttpServletResponse response, FilterChain filterChain)
            throws ServletException, IOException {

        String ip = request.getRemoteAddr();
        long currentTime = System.currentTimeMillis();

        // Rate Limiting Logic
        requestTimestamps.putIfAbsent(ip, currentTime);
        if (currentTime - requestTimestamps.get(ip) > 60000) {
            requestCounts.put(ip, new AtomicInteger(1));
            requestTimestamps.put(ip, currentTime);
        } else {
            AtomicInteger count = requestCounts.computeIfAbsent(ip, k -> new AtomicInteger(0));
            if (count.incrementAndGet() > MAX_REQUESTS_PER_MINUTE) {
                response.setStatus(HttpStatus.TOO_MANY_REQUESTS.value());
                response.getWriter().write("429 Too Many Requests - Rate Limit Exceeded");
                return;
            }
        }

        // Authorization Logic for Orders
        if (request.getRequestURI().startsWith("/api/orders")) {
            if ("OPTIONS".equalsIgnoreCase(request.getMethod())) {
                filterChain.doFilter(request, response);
                return;
            }
            String authHeader = request.getHeader("Authorization");
            if (authHeader == null || !authHeader.startsWith("Bearer ")) {
                response.setStatus(HttpStatus.UNAUTHORIZED.value());
                response.getWriter().write("401 Unauthorized - Missing or Invalid Token");
                return;
            }
        }

        filterChain.doFilter(request, response);
    }
}
