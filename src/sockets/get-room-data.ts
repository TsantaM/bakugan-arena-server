import { Server, Socket } from "socket.io/dist";
import { GetRoomData } from "../functions/get-room-data-prisma";


const createRoomState = async ({ roomId }: { roomId: string }) => {
    const roomData = await GetRoomData({ roomId })

    const player1 = {
        player: roomData?.players[1],
        bakugans: roomData?.decks.find((d) => d.user.id === roomData.players[1].id)?.bakugans,
        abilityCards: roomData?.decks.find((d) => d.user.id === roomData.players[1].id)?.AbilityCardDeck,
        exclusiveAbilityCards: roomData?.decks.find((d) => d.user.id === roomData.players[1].id)?.ExclusiveAbilityCardDeck,
        gateCards: roomData?.decks.find((d) => d.user.id === roomData.players[1].id)?.GateCardDeck,
    }

    const player2 = {
        player: roomData?.players[1],
        bakugans: roomData?.decks.find((d) => d.user.id === roomData.players[2].id)?.bakugans,
        abilityCards: roomData?.decks.find((d) => d.user.id === roomData.players[2].id)?.AbilityCardDeck,
        exclusiveAbilityCards: roomData?.decks.find((d) => d.user.id === roomData.players[2].id)?.ExclusiveAbilityCardDeck,
        gateCards: roomData?.decks.find((d) => d.user.id === roomData.players[2].id)?.GateCardDeck,
    }


    const roomState = [player1, player2]

    return roomState
}

export const getRoomData = ({ io, socket }: { io: Server, socket: Socket }) => {

    socket.on('get-room-data', async (roomId: string) => {
        socket.join(roomId)
        const roomData = await createRoomState({ roomId })

        io.to(roomId).emit('room-data', roomData)
    })

}