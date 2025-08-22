import { Server, Socket } from "socket.io";

type waitingListElements = {
    socketId: string,
    userId: string,
    deckId: string
}


let waitingList: waitingListElements[] = []


// ADD TO WAITING LIST FUNCTION

const addToWaitingList = ({ userId, deckId, socketId }: { userId: string, deckId: string, socketId: string }) => {
    const newEntry: waitingListElements = {
        socketId: socketId,
        userId: userId,
        deckId: deckId
    }

    const ckeckExist = waitingList.some(w => w.userId === userId)

    if (!ckeckExist) {
        waitingList.push(newEntry)
        console.log(`User ${userId} added to waiting list.`)
        console.log(waitingList)

    } else {
        console.log(`User ${userId} is already in the waiting list.`)
    }

}

export const removeToWaitingList = ({ userId }: { userId: string }) => {
    waitingList = waitingList.filter(w => w.userId !== userId)
    console.log(`User ${userId} removed from waiting list.`)
    console.log(waitingList)
}

const matchmaking = ({ socketId, userId }: { socketId: string, userId: string }) => {

    const player1 = waitingList.find(w => w.socketId === socketId)

    if (player1) {
        if (waitingList.length > 2) {
            const player2Candidates = waitingList.filter(w => w.userId !== userId)
            if (player2Candidates.length > 0) {
                const player2 = player2Candidates[Math.floor(Math.random() * player2Candidates.length)]
                console.log(`Match found between ${player1.userId} and ${player2.userId}`)

                // Requete Prisma qui va inserer la nouvelle room dans la BDD

                removeToWaitingList({ userId: player1.userId })
                removeToWaitingList({ userId: player2.userId })

            } else {
                console.log(`No suitable opponent found for ${player1.userId}`)
            }

        } else {

            const player2 = waitingList.find(w => w.userId !== userId)
            if (player2) {
                console.log(`Match found between ${player1.userId} and ${player2.userId}`)

                // Requete Prisma qui va inserer la nouvelle room dans la BDD

                removeToWaitingList({ userId: player1.userId })
                removeToWaitingList({ userId: player2?.userId })
            }
        }
    }

}
// SOCKET ADD TO WAITING LIST

export const setupSearchOpponentSocket = (io: Server, socket: Socket) => {
    socket.on('search-opponent', ({ userId, deckId }: { userId: string, deckId: string }) => {
        addToWaitingList({ userId, deckId, socketId: socket.id })
        matchmaking({ socketId: socket.id, userId })
    })
}