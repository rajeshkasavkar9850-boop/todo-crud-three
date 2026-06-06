import { Injectable } from "@angular/core";
import { MatSnackBar } from "@angular/material/snack-bar";


@Injectable({
    providedIn : 'root'
})
export class SnackBarService{
   constructor(
    private matSnackBar : MatSnackBar
   ){}

   openSnackBar(msg : string){
    this.matSnackBar.open(msg,`Close`,{
    horizontalPosition : 'left',
    verticalPosition : 'top',
    duration : 3000
    } )
   }
}