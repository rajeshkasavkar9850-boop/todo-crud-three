import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { Itodo } from 'src/app/model/todos';
import { GetConfirmComponent } from '../get-confirm/get-confirm.component';

@Component({
  selector: 'app-todo-list',
  templateUrl: './todo-list.component.html',
  styleUrls: ['./todo-list.component.scss']
})
export class TodoListComponent implements OnInit {
  @Input()getTodos !: Array<Itodo>

  @Output() emitEditTodo : EventEmitter<Itodo> = new EventEmitter<Itodo>()
  @Output() emitRemoveId : EventEmitter<string> = new EventEmitter<string>()
  onRemoveId: any;

  constructor(
    private _matDialog : MatDialog
  ) { }

  ngOnInit(): void {
  }

  onEditTodo(editTodo:Itodo){
  console.log(editTodo)
  this.emitEditTodo.emit(editTodo)
  }

  onRemoveTodo(removeId : string){
     console.log(removeId);
    let config = new MatDialogConfig()
    config.width = '400px'
    config.disableClose = true
    config.data = `Are you sure, you want to remove with id is "${removeId}"`

     let matDialogRef = this._matDialog.open(GetConfirmComponent,config)
     matDialogRef.afterClosed()
     .subscribe(GetConfirmComponent =>{
      if(GetConfirmComponent === true)
      this.emitRemoveId.emit(removeId)
       console.log(removeId)
     })


  }


  

}
