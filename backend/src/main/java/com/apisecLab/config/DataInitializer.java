package com.apisecLab.config;

import com.apisecLab.entity.LabModule;
import com.apisecLab.entity.TheoryModule;
import com.apisecLab.entity.Assignment;
import com.apisecLab.repository.AssignmentRepository;
import com.apisecLab.repository.LabModuleRepository;
import com.apisecLab.repository.TheoryModuleRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class DataInitializer {
    @Bean
    CommandLineRunner initializeContent(TheoryModuleRepository theoryRepository,
                                        LabModuleRepository labRepository, AssignmentRepository assignmentRepository) {
        return args -> {
            if (theoryRepository.count() == 0) {
                theoryRepository.save(new TheoryModule("API1", "Broken Object Level Authorization",
                    "Object ID manipulation; check ownership", "Authorization",
                    "<h2>Understanding BOLA</h2><p>Broken Object Level Authorization (BOLA), also known as IDOR, occurs when an API accepts an object identifier but does not verify that the authenticated user is allowed to access that specific object.</p><h3>Example</h3><pre><code>GET /api/users/123\nGET /api/users/456</code></pre><p>An attacker may change an identifier and retrieve another user's data if ownership is not checked.</p><h3>How to identify it</h3><ol><li>Find endpoints that accept object IDs.</li><li>Test with two accounts you control.</li><li>Check whether one account can access the other's object.</li></ol><h3>Prevention</h3><ul><li>Check object ownership on every request.</li><li>Enforce authorization on the server.</li><li>Do not rely on unguessable IDs as the only protection.</li></ul>"));
                theoryRepository.save(new TheoryModule("API2", "Broken Authentication",
                    "Weak token/session handling; validate identity", "Authentication",
                    "<h2>Understanding Broken Authentication</h2><p>Authentication weaknesses can allow attackers to impersonate users or take over accounts.</p><h3>Common causes</h3><ul><li>Weak or predictable credentials.</li><li>Improper token validation or expiration.</li><li>Missing brute-force protections.</li><li>Insecure password reset flows.</li></ul><h3>Prevention</h3><ul><li>Use strong password hashing such as BCrypt or Argon2.</li><li>Validate token signature, issuer, audience where applicable, and expiration.</li><li>Rate-limit login attempts and use secure recovery flows.</li></ul>"));
                theoryRepository.save(new TheoryModule("API3", "Broken Object Property Level Authorization",
                    "Mass assignment / overexposed fields", "Authorization",
                    "<h2>Understanding BOPLA</h2><p>Broken Object Property Level Authorization occurs when an API exposes sensitive object properties or allows users to modify properties they should not control.</p><h3>Examples</h3><ul><li>Returning internal fields such as password hashes or account flags.</li><li>Allowing a normal user to submit an isAdmin property.</li></ul><h3>Prevention</h3><ul><li>Use request and response DTOs with explicit fields.</li><li>Allow-list writable properties.</li><li>Apply property-level authorization checks.</li></ul>"));
                theoryRepository.save(new TheoryModule("API4", "Unrestricted Resource Consumption",
                    "Abuse of costly requests; apply limits", "Availability",
                    "<h2>Understanding Unrestricted Resource Consumption</h2><p>APIs can become unavailable or expensive when clients can trigger excessive or resource-intensive operations without suitable limits.</p><h3>Examples</h3><ul><li>Unbounded pagination or batch sizes.</li><li>Repeated expensive search or export requests.</li><li>Large uploads without size limits.</li></ul><h3>Prevention</h3><ul><li>Set request, upload, and pagination limits.</li><li>Apply rate limits and quotas.</li><li>Set execution timeouts and monitor resource usage.</li></ul>"));
                theoryRepository.save(new TheoryModule("API5", "Broken Function Level Authorization",
                    "Privileged endpoint access; enforce roles", "Authorization",
                    "<h2>Understanding BFLA</h2><p>Broken Function Level Authorization occurs when a user can invoke functions or endpoints beyond their permitted role.</p><h3>Example</h3><p>A regular user can call an administrative endpoint because the server checks only whether the user is logged in.</p><h3>Prevention</h3><ul><li>Enforce role and permission checks server-side.</li><li>Deny access by default.</li><li>Test authorization for every sensitive function and HTTP method.</li></ul>"));
                theoryRepository.save(new TheoryModule("API6", "Unrestricted Access to Sensitive Business Flows",
                    "Abuse of workflow actions", "Business Logic",
                    "<h2>Understanding Sensitive Business Flow Abuse</h2><p>Automated or repeated access to legitimate business workflows can cause harm even when each individual request is valid.</p><h3>Examples</h3><ul><li>Automated reservation or ticket purchases.</li><li>Repeated coupon or referral abuse.</li><li>Mass account creation.</li></ul><h3>Prevention</h3><ul><li>Identify sensitive business flows.</li><li>Apply per-account and contextual limits.</li><li>Detect abnormal automation and enforce workflow rules.</li></ul>"));
                theoryRepository.save(new TheoryModule("API7", "Server-Side Request Forgery (SSRF)",
                    "Unsafe server-side URLs; validate destinations", "Injection",
                    "<h2>Understanding SSRF</h2><p>Server-Side Request Forgery happens when an API fetches a user-controlled URL without adequately restricting the destination.</p><h3>Risks</h3><ul><li>Requests to internal services.</li><li>Access to cloud metadata endpoints.</li><li>Bypassing network boundaries.</li></ul><h3>Prevention</h3><ul><li>Prefer allow-listed destinations.</li><li>Block private, loopback, link-local, and reserved address ranges.</li><li>Re-check DNS resolution and redirects.</li><li>Apply outbound network restrictions.</li></ul>"));
                theoryRepository.save(new TheoryModule("API8", "Security Misconfiguration",
                    "Insecure defaults; harden configuration", "Configuration",
                    "<h2>Understanding Security Misconfiguration</h2><p>Misconfiguration includes insecure defaults, unnecessary services, verbose errors, missing security headers, and overly permissive cross-origin policies.</p><h3>Prevention</h3><ul><li>Use secure defaults and environment-specific configuration.</li><li>Disable debug endpoints in production.</li><li>Restrict CORS to trusted origins.</li><li>Keep dependencies and infrastructure patched.</li></ul>"));
                theoryRepository.save(new TheoryModule("API9", "Improper Inventory Management",
                    "Forgotten endpoints/versions; inventory and retire", "Inventory",
                    "<h2>Understanding Improper Inventory Management</h2><p>Unknown, outdated, or undocumented API hosts and versions can expose forgotten attack surfaces.</p><h3>Prevention</h3><ul><li>Maintain an inventory of API hosts, versions, and owners.</li><li>Document exposed endpoints.</li><li>Retire deprecated versions safely.</li><li>Restrict non-production environments.</li></ul>"));
                theoryRepository.save(new TheoryModule("API10", "Unsafe Consumption of APIs",
                    "Trusting third-party responses; validate and constrain", "Integration",
                    "<h2>Understanding Unsafe Consumption of APIs</h2><p>Applications may trust data received from third-party APIs without validating it or applying suitable security controls.</p><h3>Risks</h3><ul><li>Unexpected or malicious response data.</li><li>Insecure redirects or transport.</li><li>Dependency and supply-chain weaknesses.</li></ul><h3>Prevention</h3><ul><li>Validate and normalize external data.</li><li>Use TLS and verify certificates.</li><li>Set timeouts, response-size limits, and allow-lists.</li><li>Handle third-party failures safely.</li></ul>"));
            }

            if (labRepository.count() == 0) {
                labRepository.save(new LabModule("BOLA User Profile Exploit",
                    "Manipulate user ID in the endpoint to access another profile. The API does not verify that the authenticated user owns the requested resource.",
                    "EASY", "http://localhost:8081/api/v1/users/{id}", "http://localhost:8082/api/v1/users/{id}",
                    "FLAG{BOLA_001}", "[\"Try changing the ID in the URL\",\"Look at authorization headers\",\"Compare responses between vulnerable and hardened endpoints\"]"));
                labRepository.save(new LabModule("JWT Token Forgery",
                    "Explore weaknesses in token validation and understand how incorrect JWT verification can lead to impersonation.",
                    "MEDIUM", "http://localhost:8081/api/v1/auth/login", "http://localhost:8082/api/v1/auth/login",
                    "FLAG{JWT_002}", "[\"Inspect the token structure\",\"Check signature and algorithm validation\",\"Compare token validation in both services\"]"));
                labRepository.save(new LabModule("Mass Assignment Attack",
                    "Explore how accepting unexpected object properties can allow unauthorized changes to account data.",
                    "MEDIUM", "http://localhost:8081/api/v1/users/update", "http://localhost:8082/api/v1/users/update",
                    "FLAG{BOPLA_003}", "[\"Inspect the accepted request fields\",\"Look for sensitive properties\",\"Compare allow-listed updates with unrestricted binding\"]"));
                labRepository.save(new LabModule("SSRF to Internal Service",
                    "Understand how an unsafe server-side URL fetch can reach destinations that should not be publicly accessible.",
                    "HARD", "http://localhost:8081/api/v1/fetch", "http://localhost:8082/api/v1/fetch",
                    "FLAG{SSRF_004}", "[\"Identify the URL parameter\",\"Check destination validation\",\"Review restrictions on internal address ranges\"]"));
                labRepository.save(new LabModule("Privilege Escalation",
                    "Test whether a regular user can invoke an administrative endpoint without the required permissions.",
                    "HARD", "http://localhost:8081/api/v1/admin/users", "http://localhost:8082/api/v1/admin/users",
                    "FLAG{BFLA_005}", "[\"Identify administrative functions\",\"Check role enforcement on the server\",\"Compare regular-user access in both services\"]"));
            }

            if (assignmentRepository.count() == 0) {
                assignmentRepository.save(new Assignment("API Security Fundamentals", "Core concepts, trust boundaries and secure API design.", "FOUNDATIONS", "EASY", "Which control prevents a user from reading another user's invoice by changing the invoice ID?", "[\"Input validation only\",\"Object-level authorization\",\"CORS\",\"Rate limiting\"]", "B", 10));
                assignmentRepository.save(new Assignment("Authentication & JWT", "Evaluate token validation and session security.", "AUTHENTICATION", "EASY", "Which check is essential when accepting a JWT?", "[\"Decode the payload only\",\"Trust the alg header\",\"Verify the signature and claims\",\"Store the token in a URL\"]", "C", 10));
                assignmentRepository.save(new Assignment("Access Control & BOLA", "Apply object ownership and function-level authorization.", "AUTHORIZATION", "MEDIUM", "A user can access /orders/501 by changing an ID. What is the primary missing control?", "[\"Object ownership check\",\"Response compression\",\"CORS preflight\",\"Pagination\"]", "A", 10));
                assignmentRepository.save(new Assignment("Mass Assignment & Property Authorization", "Identify unsafe binding of client-controlled properties.", "BOPLA", "MEDIUM", "What is the safest approach to prevent mass assignment?", "[\"Bind every JSON field automatically\",\"Allow-list writable fields using request DTOs\",\"Hide fields in the UI\",\"Use longer object IDs\"]", "B", 10));
                assignmentRepository.save(new Assignment("SSRF & API Integrations", "Assess outbound request validation and third-party API trust.", "SSRF", "HARD", "Which defense is strongest for a feature that fetches user-supplied URLs?", "[\"Block only localhost text\",\"Allow-list destinations and validate resolved IPs and redirects\",\"Accept only HTTPS\",\"Hide the URL field\"]", "B", 10));
            }
        };
    }
}
