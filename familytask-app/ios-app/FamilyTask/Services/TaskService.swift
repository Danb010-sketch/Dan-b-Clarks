//
//  TaskService.swift
//  FamilyTask
//
//  Created on 2024
//

import Foundation
import Combine

class TaskService: ObservableObject {
    @Published var tasks: [Task] = []
    
    private let apiBaseURL = "https://api.familytask.com" // Replace with actual API URL
    
    init() {
        loadSampleTasks()
    }
    
    func loadSampleTasks() {
        // Sample data for development
        tasks = [
            Task(title: "Clean your room", description: "Organize toys and make bed", xpReward: 50, category: "Chores"),
            Task(title: "Read for 20 minutes", description: "Choose any book you like", xpReward: 75, category: "Reading"),
            Task(title: "Complete math homework", xpReward: 100, category: "Homework"),
            Task(title: "Help with dinner", description: "Set the table", xpReward: 30, category: "Family Time"),
        ]
    }
    
    func addTask(_ task: Task) {
        tasks.append(task)
        // TODO: Sync with backend API
    }
    
    func toggleTaskCompletion(_ task: Task) {
        if let index = tasks.firstIndex(where: { $0.id == task.id }) {
            tasks[index].isCompleted.toggle()
            if tasks[index].isCompleted {
                tasks[index].completedAt = Date()
            } else {
                tasks[index].completedAt = nil
            }
            // TODO: Sync with backend API
        }
    }
    
    func deleteTasks(at offsets: IndexSet) {
        tasks.remove(atOffsets: offsets)
        // TODO: Sync with backend API
    }
    
    func fetchTasks(completion: @escaping (Result<[Task], Error>) -> Void) {
        // TODO: Implement API call
        // URLSession.shared.dataTask...
    }
}

