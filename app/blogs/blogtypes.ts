export type posts =   {
      id: number,
      title: string,
    body: string,
      tags: Array<string>
      reactions: reactions
      views: number,
      userId: number
    }

    type reactions = {
        likes: number,
        dislikes: number
      }