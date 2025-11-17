package com.familytask.ui.navigation

import androidx.compose.runtime.Composable
import androidx.navigation.NavHostController
import androidx.navigation.compose.NavHost
import androidx.navigation.compose.composable
import com.familytask.ui.screens.*

@Composable
fun AppNavigation(navController: NavHostController) {
    NavHost(
        navController = navController,
        startDestination = "login"
    ) {
        composable("login") {
            LoginScreen(navController = navController)
        }
        composable("main") {
            MainScreen(navController = navController)
        }
        composable("tasks") {
            TaskListScreen(navController = navController)
        }
        composable("routines") {
            RoutineScreen(navController = navController)
        }
        composable("rewards") {
            GamificationScreen(navController = navController)
        }
        composable("family") {
            FamilyScreen(navController = navController)
        }
        composable("profile") {
            ProfileScreen(navController = navController)
        }
    }
}

