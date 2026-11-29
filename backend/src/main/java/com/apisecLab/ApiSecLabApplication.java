package com.apisecLab;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class ApiSecLabApplication {
    public static void main(String[] args) {
        SpringApplication.run(ApiSecLabApplication.class, args);
        System.out.println("Backend is running...");
    }
}
