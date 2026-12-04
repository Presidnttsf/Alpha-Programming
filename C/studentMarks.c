#include <stdio.h>
#include <string.h>
int main()
{
    char name[] = "tauseef";
    char *lname = "akhtar";
    char students[5][20] = {"Raj", "Komal", "Piyush", "Ahmed", "Avi"};
    int scores[5][3] = {
        {85, 86, 79},
        {88, 97, 98},
        {98, 75, 96},
        {99, 92, 91},
        {82, 79, 96},
    };


    int sizeOfStudents = sizeof(students)/sizeof(students[0]);
printf("========================================\n");
    printf("Names of the students:\n");
    printf("========================================\n");
    for(int i=0; i<sizeOfStudents; i++){
        int total = 0;
        printf("%d %s Scores:\n",i+1, students[i]);


        for(int j=0; j<3; j++){
            
                printf("%d \n", scores[i][j]);
                total += scores[i][j];
        }
            printf("========================================\n");
                printf("Total: %d \n", total);
                printf("Percentage: %.2f %\n", (float)total/3);
            printf("========================================\n");
    }








return 0;
}
