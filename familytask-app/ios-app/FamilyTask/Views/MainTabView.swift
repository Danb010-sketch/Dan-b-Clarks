//
//  MainTabView.swift
//  FamilyTask
//
//  Created on 2024
//

import SwiftUI

struct MainTabView: View {
    @State private var selectedTab = 0
    
    var body: some View {
        TabView(selection: $selectedTab) {
            TaskListView()
                .tabItem {
                    Label("Tasks", systemImage: "checkmark.circle.fill")
                }
                .tag(0)
            
            RoutineView()
                .tabItem {
                    Label("Routines", systemImage: "calendar")
                }
                .tag(1)
            
            GamificationView()
                .tabItem {
                    Label("Rewards", systemImage: "star.fill")
                }
                .tag(2)
            
            FamilyView()
                .tabItem {
                    Label("Family", systemImage: "person.3.fill")
                }
                .tag(3)
            
            ProfileView()
                .tabItem {
                    Label("Profile", systemImage: "person.circle.fill")
                }
                .tag(4)
        }
    }
}

struct MainTabView_Previews: PreviewProvider {
    static var previews: some View {
        MainTabView()
            .environmentObject(TaskService())
    }
}

