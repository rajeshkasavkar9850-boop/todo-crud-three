import { Component, ElementRef, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges, ViewChild } from '@angular/core';
import { Itodo } from 'src/app/model/todos';
import { UuidService } from 'src/app/services/uuid.service';

@Component({
  selector: 'app-todo-form',
  templateUrl: './todo-form.component.html',
  styleUrls: ['./todo-form.component.scss']
})
export class TodoFormComponent implements OnInit, OnChanges {
@ViewChild('todoItem') todoItem !: ElementRef
@ViewChild('isCompleted') isCompleted !: ElementRef

@Output() emitNewTodo : EventEmitter<Itodo> = new EventEmitter<Itodo>()
@Output() emitUpdatedTodo : EventEmitter<Itodo> = new EventEmitter<Itodo>()

@Input() getEditObj! : Itodo
 isInEditMode : boolean = false
  constructor(
    private uuidService : UuidService
  ) { }
 

  ngOnInit(): void {
    console.log(this.getEditObj)
  }


  onTodoAdd(){
   let NEW_TODO :Itodo ={
     todoItem : this.todoItem.nativeElement.value,
     isCompleted : this.isCompleted.nativeElement.value === 'true',
     todoId :this.uuidService.uuid()
   }
   console.log(NEW_TODO)
   this.todoItem.nativeElement.value = ''
   this.isCompleted.nativeElement.value = true
   this.emitNewTodo.emit(NEW_TODO)

  }

    ngOnChanges(changes: SimpleChanges): void {
    console.log(changes)
    if(!!changes['getEditObj'].currentValue){
      this.isInEditMode = true
      this.todoItem.nativeElement.value = this.getEditObj.todoItem
      this.isCompleted.nativeElement.value = this.getEditObj.isCompleted
    }
  }


  onUpdateTodo(){
  let UPDATED_OBJ :Itodo ={
    todoItem : this.todoItem.nativeElement.value,
    isCompleted :this.isCompleted.nativeElement.value,
    todoId : this.getEditObj.todoId
  }
   this.emitUpdatedTodo.emit(UPDATED_OBJ)
   this.todoItem.nativeElement.value = ''
   this.isCompleted.nativeElement.value = true
   this.isInEditMode = false
  }

}
