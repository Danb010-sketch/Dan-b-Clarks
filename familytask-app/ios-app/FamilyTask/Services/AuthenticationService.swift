//
//  AuthenticationService.swift
//  FamilyTask
//
//  Created on 2024
//

import Foundation
import Combine

class AuthenticationService: ObservableObject {
    @Published var isAuthenticated = false
    @Published var currentUser: User?
    
    private let apiBaseURL = "https://api.familytask.com" // Replace with actual API URL
    
    struct User: Codable {
        let id: String
        let email: String
        let name: String
        let role: String
    }
    
    func login(email: String, password: String, completion: @escaping (Bool) -> Void) {
        // TODO: Implement actual API call
        // For now, simulate login
        DispatchQueue.main.asyncAfter(deadline: .now() + 1) {
            self.currentUser = User(id: "1", email: email, name: "User", role: "parent")
            self.isAuthenticated = true
            completion(true)
        }
    }
    
    func logout() {
        currentUser = nil
        isAuthenticated = false
    }
    
    func signUp(email: String, password: String, name: String, completion: @escaping (Bool) -> Void) {
        // TODO: Implement actual API call
        completion(true)
    }
}

