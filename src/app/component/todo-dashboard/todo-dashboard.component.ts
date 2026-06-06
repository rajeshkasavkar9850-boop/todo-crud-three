import { Component, OnInit } from '@angular/core';
import { Itodo } from 'src/app/model/todos';
import { SnackBarService } from 'src/app/services/snackBar.service';

@Component({
  selector: 'app-todo-dashboard',
  templateUrl: './todo-dashboard.component.html',
  styleUrls: ['./todo-dashboard.component.scss']
})
export class TodoDashboardComponent implements OnInit {

   todosArr:Array<Itodo> = [
  {
    todoId: '100',
    todoItem: 'Learn Angular Signals',
    isCompleted: false
  },
  {
    todoId: '102',
    todoItem: 'Complete RxJS Operators Practice',
    isCompleted: true
  },
  {
    todoId: '103',
    todoItem: 'Build E-commerce Cart Module',
    isCompleted: false
  },
  {
    todoId: '105',
    todoItem: 'Fix Production Bug',
    isCompleted: false
  },
  {
    todoId: '106',
    todoItem: 'Write Unit Test Cases',
    isCompleted: true
  },
  {
    todoId: '108',
    todoItem: 'Review Pull Requests',
    isCompleted: true
  }
];

editTodoObj ! : Itodo
  constructor(
    private _snackBar : SnackBarService
  ) { }


  ngOnInit(): void {
  }

  getNewTodo(todo :Itodo){
     console.log(todo)
     this.todosArr = [...this.todosArr,todo]
     this._snackBar.openSnackBar(`The todo ${todo.todoItem} item is added successfully!!`)
  }

  getEditTodo(editTodo :Itodo){
  console.log(editTodo)
  this.editTodoObj = editTodo
  }

  getUpdatedTodo(updatedTodo : Itodo){
    let GET_INDEX = this.todosArr.findIndex(t => t.todoId === updatedTodo.todoId )
    this.todosArr[GET_INDEX] = updatedTodo

    this._snackBar.openSnackBar(`Todo "${updatedTodo.todoItem}" updated successfully!`)
  }

  getRemoveId(removeId : string){
      let GET_INDEX = this.todosArr.findIndex(t => t.todoId === removeId )
     let removeItems = this.todosArr.splice(GET_INDEX,1)
    this._snackBar.openSnackBar(`The todo item "${removeItems[0].todoItem}" removed successfully!!!`)

  }

}
