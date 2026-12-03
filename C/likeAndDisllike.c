
#include <stdio.h>

int like(int *n){
    return ++(*n);
}

int dislike(int *n){
    return ++(*n);
}

int main()
{
    int likes = 0;
    int dislikes = 0;
    int count = 0;

    // Users liking
    printf("User1 likes: %d\n", like(&likes));
    printf("User2 likes: %d\n", like(&likes));
    printf("User3 likes: %d\n", like(&likes));
    printf("User4 likes: %d\n", like(&likes));
    printf("User5 likes: %d\n", like(&likes));
    printf("User6 likes: %d\n", like(&likes));
    printf("User7 likes: %d\n", like(&likes));

    // Users disliking
    printf("User8 dislikes: %d\n", dislike(&dislikes));
    printf("User9 dislikes: %d\n", dislike(&dislikes));

    // Final calculation
    count = likes - dislikes;

    printf("\nTotal Likes: %d\n", likes);
    printf("Total Dislikes: %d\n", dislikes);
    printf("Final Like Count: %d\n", count);

    return 0;
}
