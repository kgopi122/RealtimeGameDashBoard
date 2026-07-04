package com.gaming.leaderboard;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class CricketBowlerUpdateDTO {
    private String orgId;
    private String format;
    private String playerId;
    private int wicketsToAdd;
    private int runsConcededToAdd;
    private int ballsDeliveredToAdd;
    private boolean isDummy;
}
