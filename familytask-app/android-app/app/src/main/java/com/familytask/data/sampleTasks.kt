package com.familytask.data

import com.familytask.data.model.Task

val sampleTasks = listOf(
    Task(
        id = "1",
        title = "Clean your room",
        description = "Organize toys and make bed",
        xpReward = 50,
        category = "Chores"
    ),
    Task(
        id = "2",
        title = "Read for 20 minutes",
        description = "Choose any book you like",
        xpReward = 75,
        category = "Reading"
    ),
    Task(
        id = "3",
        title = "Complete math homework",
        xpReward = 100,
        category = "Homework"
    ),
    Task(
        id = "4",
        title = "Help with dinner",
        description = "Set the table",
        xpReward = 30,
        category = "Family Time"
    )
)

