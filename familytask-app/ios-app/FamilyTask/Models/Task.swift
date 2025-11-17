//
//  Task.swift
//  FamilyTask
//
//  Created on 2024
//

import Foundation

struct Task: Identifiable, Codable {
    let id: UUID
    var title: String
    var description: String?
    var isCompleted: Bool
    var xpReward: Int
    var category: String?
    var createdAt: Date
    var completedAt: Date?
    
    init(id: UUID = UUID(), title: String, description: String? = nil, isCompleted: Bool = false, xpReward: Int = 50, category: String? = nil, createdAt: Date = Date(), completedAt: Date? = nil) {
        self.id = id
        self.title = title
        self.description = description
        self.isCompleted = isCompleted
        self.xpReward = xpReward
        self.category = category
        self.createdAt = createdAt
        self.completedAt = completedAt
    }
}

