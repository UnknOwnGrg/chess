import type WebSocket from "ws";
import { Game } from "./Game.js";
import { INIT_GAME, MOVE } from "./message.js";

export class GameManager{
    private games : Game[];
    private pendingUser : WebSocket | null;
    private users : WebSocket[];

    constructor(){
        this.games = [] ;
        this.pendingUser = null; 
        this.users = []
    }

    //user will be add in the user []
    addUser(socket : WebSocket){
        this.users.push(socket);
        this.addHandler(socket);
    }

    //Simple remove logic
    removeUser(socket : WebSocket){
        this.users = this.users.filter(user => user !== socket);
    }

    private addHandler(socket : WebSocket){
        socket.on('message',(data) => {
            const message = JSON.parse(data.toString());

            if (message.type === INIT_GAME){
                if (this.pendingUser){
                    const game = new Game(this.pendingUser, socket);
                    this.games.push(game);
                    this.pendingUser = null;
                } else {
                    this.pendingUser = socket;
                }
            }


            if(message.type === MOVE){
                // Find the game this socket is part of
                const game = this.games.find(game => 
                    game.player1 === socket || game.player2 === socket
                );
                
                if (game) {
                    game.makeMove(socket, message.payload);
                }
            }
            
        });
    }
}