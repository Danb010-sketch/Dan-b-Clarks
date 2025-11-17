//
//  FamilyView.swift
//  FamilyTask
//
//  Created on 2024
//

import SwiftUI

struct FamilyView: View {
    @State private var familyMembers = [
        FamilyMember(name: "Mom", role: "Parent", avatar: "👩", xp: 2500),
        FamilyMember(name: "Dad", role: "Parent", avatar: "👨", xp: 2100),
        FamilyMember(name: "Emma", role: "Child", avatar: "👧", xp: 1800),
        FamilyMember(name: "Lucas", role: "Child", avatar: "👦", xp: 1500),
    ]
    
    var body: some View {
        NavigationView {
            ScrollView {
                VStack(spacing: 20) {
                    // Family Leaderboard
                    VStack(alignment: .leading, spacing: 12) {
                        Text("Family Leaderboard")
                            .font(.title2)
                            .fontWeight(.bold)
                            .padding(.horizontal)
                        
                        ForEach(Array(familyMembers.enumerated()), id: \.element.id) { index, member in
                            HStack {
                                Text("\(index + 1)")
                                    .font(.title3)
                                    .fontWeight(.bold)
                                    .foregroundColor(index < 3 ? .orange : .secondary)
                                    .frame(width: 30)
                                
                                Text(member.avatar)
                                    .font(.system(size: 40))
                                
                                VStack(alignment: .leading) {
                                    Text(member.name)
                                        .font(.headline)
                                    Text(member.role)
                                        .font(.caption)
                                        .foregroundColor(.secondary)
                                }
                                
                                Spacer()
                                
                                VStack(alignment: .trailing) {
                                    Text("\(member.xp) XP")
                                        .font(.headline)
                                        .foregroundColor(.orange)
                                }
                            }
                            .padding()
                            .background(Color(.systemBackground))
                            .cornerRadius(12)
                            .shadow(radius: 2)
                        }
                        .padding(.horizontal)
                    }
                    
                    // Family Challenges
                    VStack(alignment: .leading, spacing: 12) {
                        Text("Active Challenges")
                            .font(.title2)
                            .fontWeight(.bold)
                            .padding(.horizontal)
                        
                        ChallengeCard(title: "Screen-Free Weekend", progress: 0.6, xpReward: 500)
                        ChallengeCard(title: "Family Reading Hour", progress: 0.8, xpReward: 300)
                    }
                }
                .padding(.vertical)
            }
            .navigationTitle("Family")
        }
    }
}

struct ChallengeCard: View {
    let title: String
    let progress: Double
    let xpReward: Int
    
    var body: some View {
        VStack(alignment: .leading, spacing: 12) {
            HStack {
                Text(title)
                    .font(.headline)
                Spacer()
                Text("\(xpReward) XP")
                    .font(.subheadline)
                    .foregroundColor(.orange)
            }
            
            ProgressView(value: progress)
                .progressViewStyle(LinearProgressViewStyle(tint: .green))
            
            Text("\(Int(progress * 100))% Complete")
                .font(.caption)
                .foregroundColor(.secondary)
        }
        .padding()
        .background(Color(.systemBackground))
        .cornerRadius(12)
        .shadow(radius: 2)
        .padding(.horizontal)
    }
}

struct FamilyMember: Identifiable {
    let id = UUID()
    let name: String
    let role: String
    let avatar: String
    let xp: Int
}

struct FamilyView_Previews: PreviewProvider {
    static var previews: some View {
        FamilyView()
    }
}

