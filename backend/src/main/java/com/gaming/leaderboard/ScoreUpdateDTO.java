package com.gaming.leaderboard;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class ScoreUpdateDTO {
    private String playerId;
    private int scoreToAdd;
    private boolean isDummy;
}
