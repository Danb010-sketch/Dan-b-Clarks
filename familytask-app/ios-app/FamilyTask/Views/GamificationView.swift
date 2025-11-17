//
//  GamificationView.swift
//  FamilyTask
//
//  Created on 2024
//

import SwiftUI

struct GamificationView: View {
    @State private var totalXP: Int = 1250
    @State private var currentLevel: Int = 5
    @State private var streakDays: Int = 7
    
    var body: some View {
        NavigationView {
            ScrollView {
                VStack(spacing: 24) {
                    // XP and Level Card
                    VStack(spacing: 16) {
                        Text("Level \(currentLevel)")
                            .font(.title)
                            .fontWeight(.bold)
                        
                        ProgressView(value: Double(totalXP % 1000), total: 1000)
                            .progressViewStyle(LinearProgressViewStyle(tint: .orange))
                        
                        HStack {
                            VStack {
                                Text("\(totalXP)")
                                    .font(.title2)
                                    .fontWeight(.bold)
                                Text("Total XP")
                                    .font(.caption)
                                    .foregroundColor(.secondary)
                            }
                            
                            Spacer()
                            
                            VStack {
                                Text("🔥 \(streakDays)")
                                    .font(.title2)
                                    .fontWeight(.bold)
                                Text("Day Streak")
                                    .font(.caption)
                                    .foregroundColor(.secondary)
                            }
                        }
                    }
                    .padding()
                    .background(Color(.systemBackground))
                    .cornerRadius(12)
                    .shadow(radius: 2)
                    
                    // Badges Section
                    VStack(alignment: .leading, spacing: 12) {
                        Text("Badges")
                            .font(.title2)
                            .fontWeight(.bold)
                        
                        LazyVGrid(columns: [GridItem(.flexible()), GridItem(.flexible()), GridItem(.flexible())], spacing: 16) {
                            BadgeView(icon: "star.fill", title: "First Task", earned: true)
                            BadgeView(icon: "flame.fill", title: "7 Day Streak", earned: true)
                            BadgeView(icon: "trophy.fill", title: "100 Tasks", earned: false)
                            BadgeView(icon: "heart.fill", title: "Family Helper", earned: true)
                            BadgeView(icon: "book.fill", title: "Reader", earned: false)
                            BadgeView(icon: "house.fill", title: "Clean Home", earned: true)
                        }
                    }
                    .padding()
                    .background(Color(.systemBackground))
                    .cornerRadius(12)
                    .shadow(radius: 2)
                }
                .padding()
            }
            .navigationTitle("Rewards")
        }
    }
}

struct BadgeView: View {
    let icon: String
    let title: String
    let earned: Bool
    
    var body: some View {
        VStack(spacing: 8) {
            Image(systemName: icon)
                .font(.system(size: 40))
                .foregroundColor(earned ? .orange : .gray.opacity(0.3))
            
            Text(title)
                .font(.caption)
                .multilineTextAlignment(.center)
                .foregroundColor(earned ? .primary : .secondary)
        }
        .frame(maxWidth: .infinity)
        .padding()
        .background(earned ? Color.orange.opacity(0.1) : Color.gray.opacity(0.05))
        .cornerRadius(12)
    }
}

struct GamificationView_Previews: PreviewProvider {
    static var previews: some View {
        GamificationView()
    }
}

