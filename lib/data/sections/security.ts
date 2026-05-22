import { Section } from '../types';

export const securitySection: Section = {
    id: "security",
    title: "Security / Secure Backend Engineering",
    phase: 1,
    phaseLabel: "Phase 1 - Essential Foundation",
    description: "Security fundamentals, authentication, authorization, encryption, and secure coding practices for senior engineers.",
    topics: [
      "Authentication vs Authorization", "JWT", "OAuth 2.0", "Session management",
      "Password security", "Hashing", "Salting", "Multi-factor authentication",
      "Encryption", "Symmetric", "Asymmetric", "TLS/SSL", "Key management",
      "OWASP Top 10", "XSS", "CSRF", "SQL injection", "Input validation",
      "Secure coding", "Principle of least privilege", "Defense in depth", "Security testing"
    ],
    content: `# Security / Secure Backend Engineering

## 1. Authentication vs Authorization

### Authentication vs Authorization

**Authentication**: Who you are
- **Identity verification**: Proving user identity
- **Credentials**: Username/password, tokens, biometrics
- **Methods**: Passwords, 2FA, certificates, SSO

**Authorization**: What you can do
- **Permission checking**: Access control
- **Roles**: User roles and permissions
- **Policies**: Access rules and restrictions

### Authentication Methods

**Password-based**:
- Username/password
- Hashed and salted passwords
- Password policies and strength

**Token-based**:
- JWT (JSON Web Tokens)
- OAuth 2.0 tokens
- API keys

**Multi-factor**:
- SMS verification
- Authenticator apps
- Biometric authentication

### Authorization Models

**Role-Based Access Control (RBAC)**:
- Users assigned to roles
- Roles have permissions
- Easy to manage

**Attribute-Based Access Control (ABAC)**:
- Fine-grained control
- Dynamic permissions
- Complex policies

**Discretionary Access Control (DAC)**:
- Owner controls access
- File system permissions
- User-managed

## 2. JWT (JSON Web Tokens)

### What is JWT?

**JWT**: Compact, URL-safe means of representing claims between parties.

**Structure**:
\`\`\`
Header.Payload.Signature

Example:
eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyfQ.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c
\`\`\`

### JWT Components

**Header**: Algorithm and token type
\`\`\`json
{
  "alg": "HS256",
  "typ": "JWT"
}
\`\`\`

**Payload**: Claims (user data)
\`\`\`json
{
  "sub": "1234567890",
  "name": "John Doe",
  "iat": 1516239022,
  "exp": 1516242622
}
\`\`\`

**Signature**: Verification signature
- HMACSHA256(base64UrlEncode(header) + "." + base64UrlEncode(payload), secret)

### JWT Best Practices

**Security**:
- Use strong signing algorithms (RS256, HS256)
- Keep secrets secure
- Set appropriate expiration times
- Use HTTPS for transmission

**Claims**:
- Include only necessary data
- Avoid sensitive information
- Use standard claim names
- Validate all claims

### JWT Implementation

**Creating JWT**:
\`\`\`java
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.SignatureAlgorithm;

String jwt = Jwts.builder()
    .setSubject("user123")
    .claim("roles", Arrays.asList("USER", "ADMIN"))
    .setIssuedAt(new Date())
    .setExpiration(new Date(System.currentTimeMillis() + 86400000))
    .signWith(SignatureAlgorithm.HS256, "secret-key")
    .compact();
\`\`\`

**Validating JWT**:
\`\`\`java
try {
    Claims claims = Jwts.parser()
        .setSigningKey("secret-key")
        .parseClaimsJws(token)
        .getBody();
    
    String username = claims.getSubject();
    List<String> roles = claims.get("roles", List.class);
} catch (JwtException e) {
    // Invalid token
}
\`\`\`

## 3. OAuth 2.0

### What is OAuth 2.0?

**OAuth 2.0**: Authorization framework for third-party applications.

**Use cases**:
- Social login (Google, Facebook)
- API access delegation
- Single Sign-On (SSO)

### OAuth 2.0 Flow Types

**Authorization Code Flow**:
- Most secure
- For web applications
- Authorization code exchange for tokens

**Implicit Flow**:
- For SPA/mobile apps
- Direct token issuance
- Less secure (deprecated)

**Client Credentials Flow**:
- For machine-to-machine
- No user context
- Application permissions

**Resource Owner Password Flow**:
- Legacy systems
- Direct credential exchange
- Not recommended

### Authorization Code Flow

**Steps**:
1. **Authorization Request**: Client redirects to authorization server
2. **User Authentication**: User logs in and grants permission
3. **Authorization Code**: Server returns authorization code
4. **Token Exchange**: Client exchanges code for access token
5. **API Access**: Client uses access token to access resources

**Example**:
\`\`\`http
GET /authorize?
  response_type=code&
  client_id=client123&
  redirect_uri=https://app.com/callback&
  scope=read&
  state=random123
\`\`\`

### OAuth 2.0 Implementation

**Authorization Server Setup**:
\`\`\`java
@Configuration
@EnableAuthorizationServer
public class AuthServerConfig extends AuthorizationServerConfigurerAdapter {
    
    @Override
    public void configure(ClientDetailsServiceConfigurer clients) throws Exception {
        clients.inMemory()
            .withClient("client123")
            .secret(passwordEncoder().encode("secret"))
            .authorizedGrantTypes("authorization_code", "refresh_token")
            .scopes("read", "write")
            .redirectUris("https://app.com/callback");
    }
}
\`\`\`

## 4. Session Management

### Session-Based Authentication

**Session**: Server-side user state.

**Process**:
1. User logs in
2. Server creates session
3. Session ID sent to client
4. Client includes session ID in requests
5. Server validates session ID

### Session Security

**Session ID Security**:
- Use cryptographically secure random IDs
- Use HTTPS for transmission
- Set secure cookie flags
- Implement session timeout

**Cookie Security**:
\`\`\`java
// Set secure cookie flags
response.setHeader("Set-Cookie", 
    "sessionId=" + sessionId + "; " +
    "HttpOnly; " +
    "Secure; " +
    "SameSite=Strict; " +
    "Max-Age=3600");
\`\`\`

### Session Storage

**In-memory**: Fast, not scalable
- Single server
- Lost on restart
- Memory limitations

**Database**: Persistent, scalable
- Multiple servers
- Survives restarts
- Database overhead

**Redis**: Fast, scalable
- In-memory storage
- Distributed
- Automatic expiration

### Session Implementation

**Creating Session**:
\`\`\`java
@RestController
public class AuthController {
    
    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody LoginRequest request) {
        // Authenticate user
        if (authenticate(request.getUsername(), request.getPassword())) {
            String sessionId = UUID.randomUUID().toString();
            
            // Store session
            sessionStore.put(sessionId, new SessionData(
                request.getUsername(), 
                System.currentTimeMillis()
            ));
            
            // Set cookie
            ResponseCookie cookie = ResponseCookie.from("sessionId", sessionId)
                .httpOnly(true)
                .secure(true)
                .path("/")
                .maxAge(Duration.ofHours(1))
                .build();
            
            return ResponseEntity.ok()
                .header(HttpHeaders.SET_COOKIE, cookie.toString())
                .body(new AuthResponse("Login successful"));
        }
        
        return ResponseEntity.status(401)
            .body(new ErrorResponse("Invalid credentials"));
    }
}
\`\`\`

## 5. Password Security

### Password Storage

**Never store plain text passwords!**

**Hashing**: One-way transformation
- **MD5**: Broken, don't use
- **SHA-1**: Broken, don't use
- **SHA-256**: Better, but not ideal for passwords
- **bcrypt**: Designed for passwords
- **scrypt**: Memory-hard
- **Argon2**: Winner of Password Hashing Competition

### Salting

**Salt**: Random data added to password before hashing.

**Benefits**:
- Prevents rainbow table attacks
- Makes identical passwords hash differently
- Increases computational cost

**Implementation**:
\`\`\`java
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;

BCryptPasswordEncoder encoder = new BCryptPasswordEncoder();

// Hash password
String hashedPassword = encoder.encode("plainPassword");

// Verify password
boolean matches = encoder.matches("plainPassword", hashedPassword);
\`\`\`

### Password Policies

**Strong password requirements**:
- Minimum length (8+ characters)
- Complexity (uppercase, lowercase, numbers, symbols)
- No common passwords
- No personal information
- Regular expiration

**Implementation**:
\`\`\`java
public class PasswordValidator {
    
    public static boolean isValid(String password) {
        // At least 8 characters
        if (password.length() < 8) return false;
        
        // Contains uppercase
        if (!password.matches(".*[A-Z].*")) return false;
        
        // Contains lowercase
        if (!password.matches(".*[a-z].*")) return false;
        
        // Contains numbers
        if (!password.matches(".*[0-9].*")) return false;
        
        // Contains special characters
        if (!password.matches(".*[!@#$%^&*].*")) return false;
        
        return true;
    }
}
\`\`\`

## 6. Multi-Factor Authentication (MFA)

### MFA Types

**Something you know**:
- Password
- PIN
- Security questions

**Something you have**:
- Mobile phone
- Hardware token
- Smart card

**Something you are**:
- Fingerprint
- Face recognition
- Voice recognition

### TOTP (Time-based One-Time Password)

**Algorithm**:
- Shared secret between server and client
- Current time as input
- Hash function (HMAC-SHA1)
- 6-8 digit code

**Implementation**:
\`\`\`java
import org.apache.commons.codec.binary.Base32;
import javax.crypto.Mac;
import javax.crypto.spec.SecretKeySpec;

public class TOTPGenerator {
    
    public static String generateTOTP(String secret) {
        long timeStep = System.currentTimeMillis() / 30000; // 30-second steps
        
        byte[] key = new Base32().decode(secret);
        byte[] data = longToBytes(timeStep);
        
        Mac mac = Mac.getInstance("HmacSHA1");
        mac.init(new SecretKeySpec(key, "HmacSHA1"));
        byte[] hash = mac.doFinal(data);
        
        int offset = hash[hash.length - 1] & 0x0F;
        int binary = ((hash[offset] & 0x7F) << 24) |
                    ((hash[offset + 1] & 0xFF) << 16) |
                    ((hash[offset + 2] & 0xFF) << 8) |
                    (hash[offset + 3] & 0xFF);
        
        int otp = binary % 1000000;
        return String.format("%06d", otp);
    }
}
\`\`\`

## 7. Encryption

### Symmetric Encryption

**Same key for encryption and decryption**.

**Algorithms**:
- **AES**: Advanced Encryption Standard
- **DES**: Data Encryption Standard (deprecated)
- **3DES**: Triple DES (deprecated)

**AES Implementation**:
\`\`\`java
import javax.crypto.Cipher;
import javax.crypto.KeyGenerator;
import javax.crypto.SecretKey;
import javax.crypto.spec.SecretKeySpec;
import java.util.Base64;

public class AESEncryption {
    
    private static final String ALGORITHM = "AES";
    private static final String TRANSFORMATION = "AES/ECB/PKCS5Padding";
    
    public static String encrypt(String plainText, String key) throws Exception {
        SecretKey secretKey = new SecretKeySpec(key.getBytes(), ALGORITHM);
        Cipher cipher = Cipher.getInstance(TRANSFORMATION);
        cipher.init(Cipher.ENCRYPT_MODE, secretKey);
        
        byte[] encryptedBytes = cipher.doFinal(plainText.getBytes());
        return Base64.getEncoder().encodeToString(encryptedBytes);
    }
    
    public static String decrypt(String encryptedText, String key) throws Exception {
        SecretKey secretKey = new SecretKeySpec(key.getBytes(), ALGORITHM);
        Cipher cipher = Cipher.getInstance(TRANSFORMATION);
        cipher.init(Cipher.DECRYPT_MODE, secretKey);
        
        byte[] decryptedBytes = cipher.doFinal(Base64.getDecoder().decode(encryptedText));
        return new String(decryptedBytes);
    }
}
\`\`\`

### Asymmetric Encryption

**Different keys for encryption and decryption**.

**Algorithms**:
- **RSA**: Rivest-Shamir-Adleman
- **ECC**: Elliptic Curve Cryptography

**RSA Implementation**:
\`\`\`java
import java.security.KeyPair;
import java.security.KeyPairGenerator;
import java.security.PrivateKey;
import java.security.PublicKey;
import java.util.Base64;

public class RSAEncryption {
    
    public static KeyPair generateKeyPair() throws Exception {
        KeyPairGenerator keyGen = KeyPairGenerator.getInstance("RSA");
        keyGen.initialize(2048);
        return keyGen.generateKeyPair();
    }
    
    public static String encrypt(String plainText, PublicKey publicKey) throws Exception {
        Cipher cipher = Cipher.getInstance("RSA");
        cipher.init(Cipher.ENCRYPT_MODE, publicKey);
        
        byte[] encryptedBytes = cipher.doFinal(plainText.getBytes());
        return Base64.getEncoder().encodeToString(encryptedBytes);
    }
    
    public static String decrypt(String encryptedText, PrivateKey privateKey) throws Exception {
        Cipher cipher = Cipher.getInstance("RSA");
        cipher.init(Cipher.DECRYPT_MODE, privateKey);
        
        byte[] decryptedBytes = cipher.doFinal(Base64.getDecoder().decode(encryptedText));
        return new String(decryptedBytes);
    }
}
\`\`\`

### TLS/SSL

**TLS**: Transport Layer Security
**SSL**: Secure Sockets Layer (deprecated)

**Handshake Process**:
1. Client hello
2. Server hello
3. Certificate exchange
4. Key exchange
5. Finished messages

**Implementation**:
\`\`\`java
import javax.net.ssl.HttpsURLConnection;
import java.net.URL;

public class TLSExample {
    
    public static void makeHttpsRequest() throws Exception {
        URL url = new URL("https://api.example.com/data");
        HttpsURLConnection connection = (HttpsURLConnection) url.openConnection();
        
        // Verify SSL certificate
        connection.setHostnameVerifier((hostname, session) -> {
            // Implement hostname verification
            return true;
        });
        
        // Make request
        connection.setRequestMethod("GET");
        
        int responseCode = connection.getResponseCode();
        if (responseCode == 200) {
            // Process response
        }
    }
}
\`\`\`

## 8. OWASP Top 10

### 1. Broken Access Control

**Issue**: Improperly implemented restrictions.

**Prevention**:
- Implement proper authorization checks
- Use secure by default
- Log access failures
- Review access controls regularly

### 2. Cryptographic Failures

**Issue**: Poor encryption practices.

**Prevention**:
- Use strong algorithms
- Protect keys properly
- Use TLS everywhere
- Implement proper key management

### 3. Injection

**Issue**: User input interpreted as code.

**Types**:
- SQL injection
- NoSQL injection
- Command injection
- LDAP injection

**Prevention**:
- Use parameterized queries
- Validate input
- Use ORMs
- Implement least privilege

### 4. Insecure Design

**Issue**: Flawed security architecture.

**Prevention**:
- Security by design
- Threat modeling
- Secure coding practices
- Regular security reviews

### 5. Security Misconfiguration

**Issue**: Insecure default configurations.

**Prevention**:
- Remove unused features
- Change default credentials
- Keep software updated
- Implement security headers

### 6. Vulnerable Components

**Issue**: Outdated or vulnerable libraries.

**Prevention**:
- Regular dependency updates
- Vulnerability scanning
- Use trusted sources
- Monitor security advisories

### 7. Identification & Authentication Failures

**Issue**: Weak authentication mechanisms.

**Prevention**:
- Strong password policies
- Multi-factor authentication
- Secure session management
- Proper logout

### 8. Software & Data Integrity Failures

**Issue**: Code and data integrity issues.

**Prevention**:
- Code signing
- Secure update mechanisms
- CI/CD security
- Immutable infrastructure

### 9. Security Logging & Monitoring Failures

**Issue**: Inadequate logging and monitoring.

**Prevention**:
- Comprehensive logging
- Real-time monitoring
- Alerting on suspicious activity
- Regular log reviews

### 10. Server-Side Request Forgery (SSRF)

**Issue**: Server makes requests to unintended locations.

**Prevention**:
- Allowlist URLs
- Validate redirects
- Network segmentation
- Disable unnecessary protocols

## 9. Input Validation

### Validation Principles

**Validate all input**:
- Never trust user input
- Validate on server side
- Use allowlists over blocklists
- Validate format, length, type

### Validation Techniques

**Format validation**:
\`\`\`java
public class EmailValidator {
    
    private static final String EMAIL_PATTERN = 
        "^[A-Za-z0-9+_.-]+@(.+)$";
    
    public static boolean isValid(String email) {
        return email != null && email.matches(EMAIL_PATTERN);
    }
}
\`\`\`

**Length validation**:
\`\`\`java
public class LengthValidator {
    
    public static boolean isValid(String input, int minLength, int maxLength) {
        if (input == null) return false;
        return input.length() >= minLength && input.length() <= maxLength;
    }
}
\`\`\`

### SQL Injection Prevention

**Vulnerable code**:
\`\`\`java
// VULNERABLE
String query = "SELECT * FROM users WHERE username = '" + username + "'";
Statement stmt = connection.createStatement();
ResultSet rs = stmt.executeQuery(query);
\`\`\`

**Secure code**:
\`\`\`java
// SECURE - Parameterized query
String query = "SELECT * FROM users WHERE username = ?";
PreparedStatement stmt = connection.prepareStatement(query);
stmt.setString(1, username);
ResultSet rs = stmt.executeQuery();
\`\`\`

## 10. Secure Coding Practices

### Principle of Least Privilege

**Grant minimum necessary permissions**:
- User accounts with minimal rights
- Service accounts with specific permissions
- Database access limited to required tables
- API access with specific scopes

### Defense in Depth

**Multiple layers of security**:
- Network security (firewalls, VPNs)
- Application security (authentication, authorization)
- Data security (encryption, access controls)
- Physical security (data centers)

### Secure Development Lifecycle

**Security throughout development**:
- **Requirements**: Security requirements
- **Design**: Threat modeling
- **Implementation**: Secure coding
- **Testing**: Security testing
- **Deployment**: Secure configuration
- **Maintenance**: Security updates

### Code Review Checklist

**Authentication**:
- [ ] Strong password policies
- [ ] Multi-factor authentication
- [ ] Secure session management
- [ ] Proper logout

**Authorization**:
- [ ] Role-based access control
- [ ] Principle of least privilege
- [ ] Authorization checks on all endpoints
- [ ] Proper error handling

**Data Protection**:
- [ ] Data encryption at rest
- [ ] Data encryption in transit
- [ ] Sensitive data masking
- [ ] Proper data retention

**Input Validation**:
- [ ] Server-side validation
- [ ] SQL injection prevention
- [ ] XSS prevention
- [ ] CSRF protection

## 11. Security Testing

### Penetration Testing

**Simulated attacks**:
- Network penetration testing
- Web application testing
- Social engineering
- Physical security testing

### Security Scanning

**Automated tools**:
- Static Application Security Testing (SAST)
- Dynamic Application Security Testing (DAST)
- Interactive Application Security Testing (IAST)
- Dependency scanning

### Security Testing Tools

**Open source**:
- OWASP ZAP
- Burp Suite Community
- Nessus
- OpenVAS

**Commercial**:
- Veracode
- Checkmarx
- Fortify
- Qualys

## 12. Incident Response

### Incident Response Plan

**Preparation**:
- Incident response team
- Communication plan
- Tools and procedures
- Training and awareness

**Detection**:
- Monitoring and alerting
- Log analysis
- Threat intelligence
- User reporting

**Containment**:
- Isolate affected systems
- Block malicious IPs
- Disable compromised accounts
- Preserve evidence

**Eradication**:
- Remove malware
- Patch vulnerabilities
- Update configurations
- Clean compromised data

**Recovery**:
- Restore from backups
- Verify systems
- Monitor for recurrence
- Document lessons learned

### Security Monitoring

**Key metrics**:
- Failed login attempts
- Unusual access patterns
- Data access anomalies
- System performance issues

**Alerting**:
- Real-time alerts
- Escalation procedures
- Communication channels
- Documentation procedures

## 13. Compliance and Regulations

### GDPR (General Data Protection Regulation)

**Key requirements**:
- Data protection by design
- Consent for data processing
- Data breach notification
- Right to be forgotten

### PCI DSS (Payment Card Industry)

**Requirements**:
- Secure network
- Protect cardholder data
- Vulnerability management
- Access control

### HIPAA (Health Insurance Portability)

**Requirements**:
- Administrative safeguards
- Physical safeguards
- Technical safeguards
- Breach notification

## 14. Best Practices Summary

### Development

**Secure coding**:
- Input validation
- Output encoding
- Error handling
- Logging and monitoring

**Authentication**:
- Strong passwords
- Multi-factor authentication
- Secure session management
- Proper logout

**Authorization**:
- Principle of least privilege
- Role-based access control
- Regular access reviews
- Audit trails

### Operations

**Infrastructure security**:
- Regular updates
- Secure configurations
- Network segmentation
- Backup and recovery

**Monitoring**:
- Real-time alerts
- Log analysis
- Threat detection
- Incident response

### Culture

**Security awareness**:
- Regular training
- Phishing simulations
- Security champions
- Communication

**Continuous improvement**:
- Security assessments
- Penetration testing
- Code reviews
- Lessons learned

## Summary

Security is a critical aspect of backend engineering. Understanding these concepts enables you to:

- Design secure systems
- Implement proper authentication and authorization
- Protect sensitive data
- Prevent common vulnerabilities
- Respond to security incidents

The key is to build security into systems from the beginning, not as an afterthought. Good security practices protect both your organization and your users.

## 16. Advanced Architecture

### Secure System Architecture

**Defense-in-depth approach**:
- **Multiple layers**: Security controls at each level
- **Least privilege**: Minimum access required
- **Zero trust**: Never trust, always verify
- **Secure by default**: Security enabled out of the box

**Architecture components**:
- **Perimeter security**: Firewalls, WAF, DDoS protection
- **Network security**: Segmentation, VPN, private networks
- **Application security**: Input validation, secure coding
- **Data security**: Encryption, access controls, backup

**Design principles**:
- **Fail secure**: Default to secure state
- **Economy of mechanism**: Keep it simple
- **Complete mediation**: Check every access
- **Open design**: Security through transparency

### Zero-Trust Architecture

**Zero-trust principles**:
- **Never trust**: Always verify
- **Least privilege**: Minimum access
- **Micro-segmentation**: Isolate resources
- **Continuous monitoring**: Real-time validation

**Implementation components**:
- **Identity verification**: Strong authentication
- **Device security**: Endpoint validation
- **Network segmentation**: Micro-segmentation
- **Data protection**: End-to-end encryption

**Zero-trust workflow**:
1. **Verify identity**: Multi-factor authentication
2. **Validate device**: Security posture check
3. **Enforce policy**: Context-based access
4. **Monitor continuously**: Real-time analytics
5. **Adapt dynamically**: Policy adjustments

### Microservices Security

**Microservices security challenges**:
- **Service-to-service**: Authentication and authorization
- **Data protection**: Encrypt communications
- **API security**: Rate limiting, input validation
- **Service mesh**: Secure communication

**Security patterns**:
- **API gateway**: Centralized security
- **Service mesh**: mTLS, service identity
- **OAuth 2.0**: Delegated authorization
- **JWT tokens**: Stateless authentication

**Best practices**:
- **Secure communication**: TLS everywhere
- **Service isolation**: Network segmentation
- **Secrets management**: Centralized secrets
- **Audit logging**: Comprehensive tracking

## 17. Advanced Cryptography

### End-to-End Encryption

**E2E encryption principles**:
- **Client-side encryption**: Data encrypted before transmission
- **Server cannot decrypt**: Only clients can decrypt
- **Key management**: Secure key distribution
- **Forward secrecy**: Compromise resistance

**Implementation approaches**:
- **Public key cryptography**: Asymmetric encryption
- **Key exchange**: Diffie-Hellman, ECDH
- **Digital signatures**: Authentication and integrity
- **Certificate management**: PKI infrastructure

**Use cases**:
- **Messaging apps**: Secure communication
- **File storage**: Encrypted cloud storage
- **Video conferencing**: Secure media streams
- **Email encryption**: PGP, S/MIME

### Encryption Key Management

**Key lifecycle management**:
- **Key generation**: Cryptographically secure
- **Key distribution**: Secure transport
- **Key rotation**: Regular updates
- **Key destruction**: Secure deletion

**Key storage solutions**:
- **Hardware security modules**: HSM devices
- **Cloud KMS**: AWS KMS, Azure Key Vault
- **Key escrow**: Backup and recovery
- **Key derivation**: PBKDF2, HKDF

**Security considerations**:
- **Key strength**: Appropriate key sizes
- **Key protection**: Access controls
- **Key backup**: Disaster recovery
- **Key compromise**: Incident response

### Digital Signatures

**Digital signature concepts**:
- **Authentication**: Verify identity
- **Integrity**: Detect tampering
- **Non-repudiation**: Cannot deny signing
- **Timestamping**: Proof of existence

**Signature algorithms**:
- **RSA**: Widely supported
- **ECDSA**: More efficient
- **EdDSA**: Modern, secure
- **DSA**: Older standard

**Implementation patterns**:
- **Code signing**: Software distribution
- **Document signing**: Legal documents
- **Transaction signing**: Financial transactions
- **Certificate signing**: PKI certificates

## 18. Advanced Threats

### Advanced Persistent Threats

**APT characteristics**:
- **Stealthy**: Long-term presence
- **Targeted**: Specific organizations
- **Sophisticated**: Advanced techniques
- **Persistent**: Continuous access

**APT attack lifecycle**:
1. **Reconnaissance**: Information gathering
2. **Initial compromise**: Entry point
3. **Establish foothold**: Persistence
4. **Privilege escalation**: Gain access
5. **Lateral movement**: Network expansion
6. **Data exfiltration**: Steal data
7. **Cover tracks**: Hide evidence

**Defense strategies**:
- **Threat hunting**: Proactive detection
- **Behavioral analysis**: Anomaly detection
- **Network segmentation**: Limit movement
- **Incident response**: Quick containment

### Zero-Day Vulnerabilities

**Zero-day characteristics**:
- **Unknown**: No published patches
- **Exploitable**: Attack vectors exist
- **High value**: Critical systems affected
- **Time-sensitive**: Patch window

**Protection strategies**:
- **Defense in depth**: Multiple layers
- **Application whitelisting**: Allow only approved
- **Behavior-based detection**: Anomaly identification
- **Rapid patching**: Quick deployment

**Response procedures**:
- **Isolation**: Contain affected systems
- **Analysis**: Understand vulnerability
- **Mitigation**: Temporary fixes
- **Recovery**: Restore operations

### Insider Threats

**Insider threat types**:
- **Malicious**: Intentional harm
- **Negligent**: Accidental exposure
- **Compromised**: External control
- **Unaware**: Lack of training

**Detection methods**:
- **Behavioral analysis**: Anomaly detection
- **Access monitoring**: Unusual patterns
- **Data loss prevention**: Content inspection
- **User activity monitoring**: Behavior tracking

**Prevention strategies**:
- **Least privilege**: Minimum access
- **Separation of duties**: Multiple approvals
- **Background checks**: Pre-employment screening
- **Security awareness**: Regular training

## 19. Advanced Cloud Security

### Cloud Application Security

**Cloud security challenges**:
- **Shared responsibility**: Clear boundaries
- **Multi-tenancy**: Isolation concerns
- **API security**: Cloud service interfaces
- **Data sovereignty**: Geographic restrictions

**Security controls**:
- **Identity and access management**: Cloud IAM
- **Network security**: VPC, security groups
- **Data protection**: Encryption, backup
- **Monitoring**: Cloud-native logging

**Cloud security best practices**:
- **Secure configuration**: Hardened cloud resources
- **Data classification**: Sensitivity labeling
- **Compliance**: Industry standards
- **Automation**: Security as code

### Cloud Security Best Practices

**Infrastructure security**:
- **VPC design**: Network segmentation
- **Security groups**: Firewall rules
- **Bastion hosts**: Secure access
- **Private endpoints**: Direct connections

**Data security**:
- **Encryption at rest**: Cloud KMS
- **Encryption in transit**: TLS everywhere
- **Data classification**: Sensitivity levels
- **Backup and recovery**: Disaster preparedness

**Access management**:
- **IAM policies**: Principle of least privilege
- **Multi-factor authentication**: Enhanced security
- **Role-based access**: Job function permissions
- **Temporary credentials**: Time-limited access

### Cloud Compliance

**Compliance frameworks**:
- **SOC 2**: Security controls
- **ISO 27001**: Information security
- **PCI DSS**: Payment card industry
- **HIPAA**: Healthcare information

**Compliance automation**:
- **Continuous monitoring**: Real-time compliance
- **Policy as code**: Automated enforcement
- **Audit trails**: Comprehensive logging
- **Reporting**: Compliance dashboards

**Regional requirements**:
- **GDPR**: European data protection
- **CCPA**: California privacy
- **Data residency**: Local storage
- **Cross-border transfers**: Legal requirements

## 20. Advanced API Security

### REST API Security

**API security principles**:
- **Authentication**: Verify identity
- **Authorization**: Check permissions
- **Input validation**: Prevent injection
- **Rate limiting**: Prevent abuse

**Security mechanisms**:
- **OAuth 2.0**: Delegated authorization
- **JWT tokens**: Stateless authentication
- **API keys**: Simple authentication
- **mTLS**: Mutual authentication

**Best practices**:
- **HTTPS only**: Encrypted communication
- **Input validation**: Sanitize all inputs
- **Error handling**: Don't leak information
- **Logging**: Security events

### API Rate Limiting

**Rate limiting strategies**:
- **Fixed window**: Time-based limits
- **Sliding window**: Rolling limits
- **Token bucket**: Burst handling
- **Distributed limits**: Multi-instance

**Implementation approaches**:
- **API gateway**: Centralized control
- **Middleware**: Application-level
- **Load balancer**: Network-level
- **CDN**: Edge-level

**Rate limiting policies**:
- **User-based**: Per user limits
- **IP-based**: Per address limits
- **Endpoint-based**: Per API limits
- **Tier-based**: Subscription limits

### API Abuse Prevention

**Abuse detection**:
- **Anomaly detection**: Unusual patterns
- **Behavioral analysis**: Usage patterns
- **Machine learning**: Automated detection
- **Manual review**: Human oversight

**Prevention techniques**:
- **CAPTCHA**: Human verification
- **Device fingerprinting**: Track devices
- **IP reputation**: Block malicious IPs
- **Account monitoring**: Suspicious activity

**Response strategies**:
- **Rate limiting**: Throttle requests
- **Blocking**: Deny access
- **Alerting**: Notify security team
- **Legal action**: Report abuse

## 21. Advanced DevSecOps

### CI/CD Security Integration

**Security in CI/CD**:
- **Static analysis**: Code scanning
- **Dependency scanning**: Vulnerability checks
- **Container scanning**: Image security
- **Infrastructure as code**: Security validation

**Security gates**:
- **Pre-commit**: Developer checks
- **Build pipeline**: Automated scanning
- **Testing**: Security testing
- **Deployment**: Security validation

**Tools and technologies**:
- **SAST**: Static Application Security Testing
- **DAST**: Dynamic Application Security Testing
- **SCA**: Software Composition Analysis
- **IAST**: Interactive Application Security Testing

### Security as Code

**Infrastructure as code security**:
- **Terraform security**: Secure configurations
- **CloudFormation**: Template validation
- **Ansible security**: Playbook security
- **Kubernetes**: Pod security policies

**Policy as code**:
- **OPA/Gatekeeper**: Policy enforcement
- **Conftest**: Configuration testing
- **Checkov**: Infrastructure scanning
- **TFSec**: Terraform security

**Compliance as code**:
- **Automated compliance**: Policy validation
- **Continuous monitoring**: Real-time checks
- **Audit trails**: Comprehensive logging
- **Reporting**: Compliance dashboards

**DevSecOps culture**:
- **Security champions**: Team advocates
- **Shared responsibility**: Everyone owns security
- **Automation**: Security at scale
- **Continuous improvement**: Learning and adaptation`,
    questions: [
      // Authentication vs Authorization
      { id: "sec-1", text: "What is the difference between authentication and authorization?", difficulty: "easy" },
      { id: "sec-2", text: "What are different authentication methods?", difficulty: "medium" },
      { id: "sec-3", text: "What are different authorization models?", difficulty: "medium" },
      
      // JWT
      { id: "sec-4", text: "What is JWT and how does it work?", difficulty: "medium" },
      { id: "sec-5", text: "What are JWT best practices?", difficulty: "medium" },
      { id: "sec-6", text: "How do you implement JWT in Java?", difficulty: "hard" },
      
      // OAuth 2.0
      { id: "sec-7", text: "What is OAuth 2.0 and when would you use it?", difficulty: "medium" },
      { id: "sec-8", text: "What are different OAuth 2.0 flow types?", difficulty: "medium" },
      { id: "sec-9", text: "How does the OAuth 2.0 authorization code flow work?", difficulty: "hard" },
      
      // Session Management
      { id: "sec-10", text: "What is session-based authentication?", difficulty: "easy" },
      { id: "sec-11", text: "How do you secure sessions?", difficulty: "medium" },
      { id: "sec-12", text: "What are different session storage options?", difficulty: "medium" },
      
      // Password Security
      { id: "sec-13", text: "How should you store passwords securely?", difficulty: "easy" },
      { id: "sec-14", text: "What is password salting and why is it important?", difficulty: "medium" },
      { id: "sec-15", text: "What are good password policies?", difficulty: "medium" },
      
      // MFA
      { id: "sec-16", text: "What is multi-factor authentication?", difficulty: "easy" },
      { id: "sec-17", text: "How does TOTP work?", difficulty: "hard" },
      { id: "sec-18", text: "What are different MFA types?", difficulty: "medium" },
      
      // Encryption
      { id: "sec-19", text: "What is the difference between symmetric and asymmetric encryption?", difficulty: "medium" },
      { id: "sec-20", text: "How do you implement AES encryption?", difficulty: "hard" },
      { id: "sec-21", text: "How does TLS/SSL work?", difficulty: "medium" },
      
      // OWASP Top 10
      { id: "sec-22", text: "What are the OWASP Top 10 vulnerabilities?", difficulty: "medium" },
      { id: "sec-23", text: "How do you prevent SQL injection?", difficulty: "medium" },
      { id: "sec-24", text: "What is broken access control?", difficulty: "easy" },
      { id: "sec-25", text: "How do you prevent XSS attacks?", difficulty: "medium" },
      
      // Input Validation
      { id: "sec-26", text: "What are input validation principles?", difficulty: "medium" },
      { id: "sec-27", text: "How do you validate user input?", difficulty: "medium" },
      { id: "sec-28", text: "How do you prevent injection attacks?", difficulty: "hard" },
      
      // Secure Coding
      { id: "sec-29", text: "What is the principle of least privilege?", difficulty: "easy" },
      { id: "sec-30", text: "What is defense in depth?", difficulty: "medium" },
      { id: "sec-31", text: "What is a secure development lifecycle?", difficulty: "medium" },
      
      // Security Testing
      { id: "sec-32", text: "What is penetration testing?", difficulty: "medium" },
      { id: "sec-33", text: "What are security scanning tools?", difficulty: "medium" },
      { id: "sec-34", text: "How do you test application security?", difficulty: "hard" },
      
      // Incident Response
      { id: "sec-35", text: "What is an incident response plan?", difficulty: "medium" },
      { id: "sec-36", text: "How do you handle security incidents?", difficulty: "hard" },
      { id: "sec-37", text: "What should you monitor for security?", difficulty: "medium" },
      
      // Compliance
      { id: "sec-38", text: "What are GDPR requirements?", difficulty: "medium" },
      { id: "sec-39", text: "What are PCI DSS requirements?", difficulty: "medium" },
      { id: "sec-40", text: "What are HIPAA requirements?", difficulty: "medium" },
      
      // Best Practices
      { id: "sec-41", text: "What are secure coding best practices?", difficulty: "medium" },
      { id: "sec-42", text: "How do you implement secure authentication?", difficulty: "hard" },
      { id: "sec-43", text: "How do you protect sensitive data?", difficulty: "hard" },
      
      // Advanced - Architecture
      { id: "sec-44", text: "How would you design a secure system architecture?", difficulty: "hard" },
      { id: "sec-45", text: "How do you implement zero-trust architecture?", difficulty: "hard" },
      { id: "sec-46", text: "How do you secure microservices?", difficulty: "hard" },
      
      // Advanced - Cryptography
      { id: "sec-47", text: "How do you implement end-to-end encryption?", difficulty: "hard" },
      { id: "sec-48", text: "How do you manage encryption keys?", difficulty: "hard" },
      { id: "sec-49", text: "How do you implement digital signatures?", difficulty: "hard" },
      
      // Advanced - Advanced Threats
      { id: "sec-50", text: "How do you prevent advanced persistent threats?", difficulty: "hard" },
      { id: "sec-51", text: "How do you handle zero-day vulnerabilities?", difficulty: "hard" },
      { id: "sec-52", text: "How do you detect and prevent insider threats?", difficulty: "hard" },
      
      // Advanced - Cloud Security
      { id: "sec-53", text: "How do you secure cloud applications?", difficulty: "hard" },
      { id: "sec-54", text: "How do you implement cloud security best practices?", difficulty: "hard" },
      { id: "sec-55", text: "How do you handle cloud compliance requirements?", difficulty: "hard" },
      
      // Advanced - API Security
      { id: "sec-56", text: "How do you secure REST APIs?", difficulty: "hard" },
      { id: "sec-57", text: "How do you implement API rate limiting?", difficulty: "hard" },
      { id: "sec-58", text: "How do you prevent API abuse?", difficulty: "hard" },
      
      // Advanced - DevSecOps
      { id: "sec-59", text: "How do you integrate security into CI/CD?", difficulty: "hard" },
      { id: "sec-60", text: "How do you implement security as code?", difficulty: "hard" }
    ]
  };
