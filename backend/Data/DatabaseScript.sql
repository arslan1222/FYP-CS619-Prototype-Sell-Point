CREATE DATABASE IF NOT EXISTS FYPPrototypeDB;
USE FYPPrototypeDB;

CREATE TABLE Users (
    Id INT PRIMARY KEY AUTO_INCREMENT,
    FirstName VARCHAR(50) NOT NULL,
    LastName VARCHAR(50) NOT NULL,
    Email VARCHAR(100) UNIQUE NOT NULL,
    PasswordHash VARCHAR(255) NOT NULL,
    PhoneNumber VARCHAR(20),
    DateOfBirth DATE,
    Address TEXT,
    City VARCHAR(50),
    State VARCHAR(50),
    Country VARCHAR(50),
    PostalCode VARCHAR(20),
    IsActive BOOLEAN DEFAULT TRUE,
    EmailConfirmed BOOLEAN DEFAULT FALSE,
    PasswordResetToken VARCHAR(255),
    ResetTokenExpiry DATETIME,
    CreatedAt DATETIME DEFAULT CURRENT_TIMESTAMP,
    UpdatedAt DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Sample insert for testing
INSERT INTO Users (FirstName, LastName, Email, PasswordHash, PhoneNumber, DateOfBirth, Address, City, State, Country, PostalCode)
VALUES 
('John', 'Doe', 'john.doe@example.com', 'hashed_password_here', '+1234567890', '1990-01-01', '123 Main St', 'New York', 'NY', 'USA', '10001');