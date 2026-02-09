import { Chess } from "chess.js";
import type WebSocket from "ws";
import { GAME_OVER, INIT_GAME, MOVE } from "./message.js";

//Main game logic will be here
export class Game{
    public player1 : WebSocket; 
    public player2 : WebSocket;
    private startTime : Date;
    private board: Chess; //it will add validation and chess logic

    constructor(player1 : WebSocket, player2 : WebSocket){
        this.player1 = player1; 
        this.player2 = player2;
        this.board = new Chess(); 
        this.startTime = new Date();
        this.player1.send(JSON.stringify({
            type : INIT_GAME, 
            payload : {
                color : "white"
            }
        }))
        this.player2.send(JSON.stringify({
            type: INIT_GAME, 
            payload : {
                color : "black"
            }
        }))
    }

    makeMove(socket : WebSocket, move: {
        from : string;
        to : string;
    }){
        // Check if it's the correct player's turn
        // Even number of moves = white's turn (player1), odd = black's turn (player2)
        if (this.board.moves().length % 2 === 0 && socket !== this.player1){
            return; // Not white's turn
        }

        if (this.board.moves().length % 2 === 1 && socket !== this.player2){
            return; // Not black's turn  
        }

        try{
            this.board.move(move);
        }catch(error){
            console.error("Invalid move:", error);
            return; // Don't process invalid moves
        }

        // Send move to both players
        const moveMessage = JSON.stringify({
            type: MOVE,
            payload: move
        });
        
        this.player1.send(moveMessage);
        this.player2.send(moveMessage);

        // Check if game is over after the move
        if(this.board.isGameOver()){
            const gameOverMessage = JSON.stringify({
                type : GAME_OVER, 
                payload: {
                    winner : this.board.turn() === "w" ? "black": "white"
                }
            });
            this.player1.send(gameOverMessage);
            this.player2.send(gameOverMessage);
        }
    }
}