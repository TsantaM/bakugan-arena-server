import prisma from "../lib/prisma-client"
import { waitingListElements } from "../sockets/search-opponent"

export const CreateRoom = async({players} : {players : waitingListElements[]}) => {
    return await prisma.room.create({
        data: {
            players: {
                connect: players.map((p) => ({id: p.userId}))
            },
            decks: {
                connect: players.map((p) => ({id: p.deckId}))
            }
        }
    })
}