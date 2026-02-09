import { Chess } from "chess.js";
import type WebSocket from "ws";
import { GAME_OVER, INIT_GAME } from "./message.js";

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
        if (this.board.moves().length % 2 === 0 && socket !== this.player1){
            return;
        }

        if (this.board.moves().length % 2 === 0 && socket !== this.player2){
            return;
        }


        try{
            this.board.move(move);
        }catch(error){
            console.error();
        }

        if(this.board.isGameOver()){
            this.player1.send(JSON.stringify({
                type : GAME_OVER, 
                payload: {
                    winner : this.board.turn() == "w" ? "black": "white"
                }
            })); 
        } else {
            this.player2.send(JSON.stringify({
                type : GAME_OVER, 
                payload : move
            }));
        }
        }
}