//
//  ProfileView.swift
//  FamilyTask
//
//  Created on 2024
//

import SwiftUI

struct ProfileView: View {
    @EnvironmentObject var authService: AuthenticationService
    
    var body: some View {
        NavigationView {
            List {
                Section {
                    HStack {
                        Text("👤")
                            .font(.system(size: 60))
                        VStack(alignment: .leading) {
                            Text("John Doe")
                                .font(.title2)
                                .fontWeight(.bold)
                            Text("Parent")
                                .font(.subheadline)
                                .foregroundColor(.secondary)
                        }
                    }
                    .padding(.vertical, 8)
                }
                
                Section("Account") {
                    NavigationLink(destination: Text("Subscription Settings")) {
                        Label("Subscription", systemImage: "creditcard")
                    }
                    
                    NavigationLink(destination: Text("Notifications")) {
                        Label("Notifications", systemImage: "bell")
                    }
                    
                    NavigationLink(destination: Text("Privacy")) {
                        Label("Privacy & Security", systemImage: "lock")
                    }
                }
                
                Section("Support") {
                    NavigationLink(destination: Text("Help Center")) {
                        Label("Help Center", systemImage: "questionmark.circle")
                    }
                    
                    NavigationLink(destination: Text("Contact Us")) {
                        Label("Contact Support", systemImage: "envelope")
                    }
                }
                
                Section {
                    Button(action: {
                        authService.logout()
                    }) {
                        HStack {
                            Spacer()
                            Text("Sign Out")
                                .foregroundColor(.red)
                            Spacer()
                        }
                    }
                }
            }
            .navigationTitle("Profile")
        }
    }
}

struct ProfileView_Previews: PreviewProvider {
    static var previews: some View {
        ProfileView()
            .environmentObject(AuthenticationService())
    }
}

