//
//  AddTaskView.swift
//  FamilyTask
//
//  Created on 2024
//

import SwiftUI

struct AddTaskView: View {
    @Environment(\.dismiss) var dismiss
    @EnvironmentObject var taskService: TaskService
    
    @State private var title = ""
    @State private var description = ""
    @State private var xpReward = 50
    @State private var selectedCategory = "General"
    
    let categories = ["General", "Chores", "Homework", "Exercise", "Reading", "Family Time"]
    
    var body: some View {
        NavigationView {
            Form {
                Section("Task Details") {
                    TextField("Task Title", text: $title)
                    TextField("Description (optional)", text: $description, axis: .vertical)
                        .lineLimit(3...6)
                }
                
                Section("Rewards") {
                    Stepper("XP Reward: \(xpReward)", value: $xpReward, in: 10...500, step: 10)
                    Picker("Category", selection: $selectedCategory) {
                        ForEach(categories, id: \.self) { category in
                            Text(category).tag(category)
                        }
                    }
                }
            }
            .navigationTitle("New Task")
            .navigationBarTitleDisplayMode(.inline)
            .toolbar {
                ToolbarItem(placement: .navigationBarLeading) {
                    Button("Cancel") {
                        dismiss()
                    }
                }
                ToolbarItem(placement: .navigationBarTrailing) {
                    Button("Add") {
                        addTask()
                    }
                    .disabled(title.isEmpty)
                }
            }
        }
    }
    
    private func addTask() {
        let task = Task(
            id: UUID(),
            title: title,
            description: description.isEmpty ? nil : description,
            isCompleted: false,
            xpReward: xpReward,
            category: selectedCategory
        )
        taskService.addTask(task)
        dismiss()
    }
}

struct AddTaskView_Previews: PreviewProvider {
    static var previews: some View {
        AddTaskView()
            .environmentObject(TaskService())
    }
}

