package com.gaming.leaderboard;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Document(collection = "cricket_batsmen")
public class CricketBatsman {
    @Id
    private String id;
    private String orgId;
    private String format;
    private String playerId;
    private int runs;
    private int ballsFaced;
    private double strikeRate;
    private long lastUpdatedTimestamp;

    public void calculateStrikeRate() {
        this.strikeRate = (ballsFaced > 0) ? (runs * 100.0) / ballsFaced : 0.0;
    }
}
