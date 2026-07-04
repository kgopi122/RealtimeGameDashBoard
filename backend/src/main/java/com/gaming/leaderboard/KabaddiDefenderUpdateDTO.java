package com.gaming.leaderboard;

import lombok.Data;

@Data
public class KabaddiDefenderUpdateDTO {
    private String orgId;
    private String format;
    private String playerId;
    private int tacklePointsToAdd;
    private int successfulTacklesToAdd;
    private int superTacklesToAdd;
    private boolean isDummy;
}
