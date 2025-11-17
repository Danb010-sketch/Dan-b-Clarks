//
//  FamilyTaskApp.swift
//  FamilyTask
//
//  Created on 2024
//

import SwiftUI

@main
struct FamilyTaskApp: App {
    @StateObject private var authService = AuthenticationService()
    @StateObject private var taskService = TaskService()
    
    var body: some Scene {
        WindowGroup {
            ContentView()
                .environmentObject(authService)
                .environmentObject(taskService)
        }
    }
}

