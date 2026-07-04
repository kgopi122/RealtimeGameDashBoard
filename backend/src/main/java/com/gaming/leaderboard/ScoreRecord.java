package com.gaming.leaderboard;

public record ScoreRecord(int previousScore, int newScore, long timestamp) {}
