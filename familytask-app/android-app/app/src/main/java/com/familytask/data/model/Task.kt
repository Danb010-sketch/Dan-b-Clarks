package com.familytask.data.model

data class Task(
    val id: String,
    val title: String,
    val description: String? = null,
    val isCompleted: Boolean = false,
    val xpReward: Int = 50,
    val category: String? = null
)

