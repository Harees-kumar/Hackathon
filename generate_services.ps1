$services = @(
    @{
        name = "discovery-server"
        deps = "cloud-eureka-server"
        pkg = "com.ecommerce.discovery"
    },
    @{
        name = "api-gateway"
        deps = "cloud-gateway,cloud-eureka"
        pkg = "com.ecommerce.gateway"
    },
    @{
        name = "user-service"
        deps = "web,data-jpa,mysql,security,cloud-eureka,lombok"
        pkg = "com.ecommerce.userservice"
    },
    @{
        name = "product-service"
        deps = "web,data-jpa,mysql,cloud-eureka,lombok"
        pkg = "com.ecommerce.productservice"
    },
    @{
        name = "order-service"
        deps = "web,data-jpa,mysql,cloud-eureka,cloud-feign,lombok"
        pkg = "com.ecommerce.orderservice"
    }
)

foreach ($service in $services) {
    Write-Host "Generating $($service.name)..."
    $url = "https://start.spring.io/starter.zip?type=maven-project&language=java&baseDir=$($service.name)&groupId=com.ecommerce&artifactId=$($service.name)&name=$($service.name)&packageName=$($service.pkg)&packaging=jar&javaVersion=17&dependencies=$($service.deps)"
    Invoke-WebRequest -Uri $url -OutFile "$($service.name).zip"
    Expand-Archive -Path "$($service.name).zip" -DestinationPath . -Force
    Remove-Item -Path "$($service.name).zip"
}

Write-Host "Services generated successfully."
