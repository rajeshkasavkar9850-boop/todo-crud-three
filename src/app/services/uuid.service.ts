import { Injectable } from "@angular/core";

@Injectable({
    providedIn : 'root'
})

export class UuidService {
   uuid():string{
    return crypto.randomUUID()
   }
}