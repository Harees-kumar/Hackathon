package com.ecommerce.gateway.controller;

import org.springframework.http.*;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.client.RestTemplate;
import jakarta.servlet.http.HttpServletRequest;

@RestController
public class ProxyController {

    private final RestTemplate restTemplate = new RestTemplate();

    @RequestMapping(value = "/api/products/**", method = {RequestMethod.GET, RequestMethod.POST, RequestMethod.PUT, RequestMethod.DELETE})
    public ResponseEntity<String> proxyProducts(HttpServletRequest request, @RequestBody(required = false) String body) {
        String url = "http://localhost:8081" + request.getRequestURI();
        return proxyRequest(request, url, body);
    }

    @RequestMapping(value = "/api/orders/**", method = {RequestMethod.GET, RequestMethod.POST, RequestMethod.PUT, RequestMethod.DELETE})
    public ResponseEntity<String> proxyOrders(HttpServletRequest request, @RequestBody(required = false) String body) {
        String url = "http://localhost:8082" + request.getRequestURI();
        return proxyRequest(request, url, body);
    }

    private ResponseEntity<String> proxyRequest(HttpServletRequest request, String url, String body) {
        HttpHeaders headers = new HttpHeaders();
        if(request.getContentType() != null) {
            headers.setContentType(MediaType.parseMediaType(request.getContentType()));
        }
        String authHeader = request.getHeader("Authorization");
        if(authHeader != null) {
            headers.set("Authorization", authHeader);
        }

        HttpEntity<String> entity = new HttpEntity<>(body, headers);
        try {
            return restTemplate.exchange(url, HttpMethod.valueOf(request.getMethod()), entity, String.class);
        } catch (org.springframework.web.client.HttpStatusCodeException e) {
            return ResponseEntity.status(e.getStatusCode()).body(e.getResponseBodyAsString());
        }
    }
}
