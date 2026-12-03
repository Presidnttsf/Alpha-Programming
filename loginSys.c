#include <stdio.h>
#include <string.h>
int main()
{
    char str [] = "I am Tauseef Akhtar";
    for(int i=0; i<strlen(str); i++){
        printf("%c ", str[i]);
    }
    printf("\n");
    char fname[30] = "Ameen";
    char lname[] = " Ansari";
    
printf("%s\n",strcat(fname," "));
printf("%s\n",strcat(fname,lname));

        char str1 [40] = "Hi I am ";
        char str2 [] = "checking strcpy function.";

        strcpy(str1, str2);
        printf("%s\n", str1);

        printf("%s\n", strcmp(str1, str2)==0 ? "True" : "False");

        char userName[] = "Tauseef123";
        char password [] = "1234";

        char input[20];
        char passInput [10];
        printf("Enter userName: ");
        scanf("%19s", input);
        printf("Enter password: ");
        scanf("%9s", passInput);

        if(strcmp(userName, input) == 0 && strcmp(password,  passInput)==0){
            printf("You're logged in successfully!");
        }else{
            printf("Invalid credential");
        }
        

    return 0;
}
