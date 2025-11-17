//
//  RoutineView.swift
//  FamilyTask
//
//  Created on 2024
//

import SwiftUI

struct RoutineView: View {
    var body: some View {
        NavigationView {
            ScrollView {
                VStack(spacing: 20) {
                    RoutineCard(timeOfDay: "Morning", icon: "sunrise.fill", color: .orange)
                    RoutineCard(timeOfDay: "Afternoon", icon: "sun.max.fill", color: .yellow)
                    RoutineCard(timeOfDay: "Evening", icon: "moon.stars.fill", color: .blue)
                }
                .padding()
            }
            .navigationTitle("Daily Routines")
        }
    }
}

struct RoutineCard: View {
    let timeOfDay: String
    let icon: String
    let color: Color
    
    var body: some View {
        VStack(alignment: .leading, spacing: 12) {
            HStack {
                Image(systemName: icon)
                    .font(.title)
                    .foregroundColor(color)
                Text(timeOfDay)
                    .font(.title2)
                    .fontWeight(.bold)
                Spacer()
            }
            
            Text("Build consistent habits for \(timeOfDay.lowercased()) activities")
                .font(.subheadline)
                .foregroundColor(.secondary)
            
            Button("Manage Routine") {
                // Handle routine management
            }
            .buttonStyle(.borderedProminent)
        }
        .padding()
        .background(Color(.systemBackground))
        .cornerRadius(12)
        .shadow(radius: 2)
    }
}

struct RoutineView_Previews: PreviewProvider {
    static var previews: some View {
        RoutineView()
    }
}

