import prisma from "../lib/prisma-client"


export const GetRoomData = ({ roomId }: { roomId: string }) => {
    return prisma.room.findUnique({
        where: {
            id: roomId
        },
        select: {
            id: true,
            players: {
                select: {
                    id: true,
                    username: true,
                    image: true,
                }
            },
            decks: {
                select: {
                    id: true,
                    user: {
                        select: {
                            id: true
                        }
                    },
                    bakugans: {
                        select: {
                            id: true,
                            image: true,
                            nom: true,
                            attribut: true,
                        }
                    },
                    AbilityCardDeck: {
                        select: {
                            id: true,
                            abilityCard: {
                                select: {
                                    id: true,
                                    nom: true,
                                    attributs: true,
                                }
                            }
                        }
                    },
                    ExclusiveAbilityCardDeck: {
                        select: {
                            id: true,
                            exclusiveAbilityCards: {
                                select: {
                                    id: true,
                                    nom: true,
                                    bakugan: {
                                        select: {
                                            id: true
                                        }
                                    }
                                }
                            }
                        }
                    },
                    GateCardDeck: {
                        select: {
                            id: true,
                            gateCards: {
                                select: {
                                    id: true,
                                    nom: true,
                                }
                            }
                        }
                    }
                }
            }
        }
    })
} 

export type GetRoomDataType = Exclude<Awaited<ReturnType<typeof GetRoomData>>, undefined>