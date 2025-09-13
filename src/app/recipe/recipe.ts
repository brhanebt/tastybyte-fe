import { Component, ViewChild } from '@angular/core';
import { FormGroup, FormsModule, Validators, ReactiveFormsModule, FormControl, FormBuilder } from '@angular/forms';
import { MatFormField, MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';

import {MatPaginator, MatPaginatorModule} from '@angular/material/paginator';
import {MatTableDataSource, MatTableModule} from '@angular/material/table';
import { HttpClient } from '@angular/common/http';
import { MatIconModule } from '@angular/material/icon';
import Swal from 'sweetalert2';
import { RecipeItem } from '../recipeitem';

@Component({
  selector: 'app-recipe',
  imports: [MatInputModule, MatFormField, FormsModule,
    MatSelectModule, ReactiveFormsModule,
    MatPaginatorModule, MatTableModule, MatIconModule],
  templateUrl: './recipe.html',
  styleUrl: './recipe.css'
})
export class Recipe {
  recipeForm: FormGroup;
  edit: boolean=false;
  constructor(private http: HttpClient,private fb: FormBuilder) {
    this.recipeForm = this.fb.group({
      id: new FormControl('', Validators.required),
      title: new FormControl('', Validators.required),
      description: new FormControl('', Validators.required),
      ingredients: new FormControl('', Validators.required),
      instructions: new FormControl('', Validators.required)
    });
    this.getAllRecipes();
  }

  displayedColumns: string[] = ['id','title', 'description', 'ingredients', 'instructions','action'];
  dataSource = new MatTableDataSource<any>;

  @ViewChild(MatPaginator) paginator!: MatPaginator;

  onAdd():void{
      const recipe: RecipeItem = this.recipeForm.value;
      this.http.post('http://localhost:8181/api/recipes', recipe).subscribe(()=>{
        Swal.fire({
          icon:"success",
          title:"Recipe Added Successfully",
          showConfirmButton: false,
          timer: 1000
        });
        this.getAllRecipes();
        this.clear();
      });
  }


  getAllRecipes(){
    this.http.get('http://localhost:8181/api/recipes').subscribe((resultData:any)=>{
      this.dataSource=new MatTableDataSource(resultData);
      this.dataSource.paginator=this.paginator;
    });
  }


deleteItem(item: any) {
  Swal.fire({
    icon:"warning",
    title:"Are you sure you want to delete this recipe?",
    showCancelButton: true,
    confirmButtonText: "Delete",
    confirmButtonColor: "#d33",
    cancelButtonColor: "#3085d6"
  }).then((result)=>{
    if(result.isConfirmed){
      this.http.delete('http://localhost:8181/api/recipes'+'/'+item?.id).subscribe((result)=>{
        Swal.fire({
          icon:"success",
          title:"Recipe Deleted Successfully",
          showConfirmButton: false,
          timer: 1000
        });
        this.getAllRecipes();
      });
    }
  });
}
editItem(item: RecipeItem) {
  this.edit = true;
  console.log("item: ", item );
  this.recipeForm.setValue(item);
}
clear() {
  this.recipeForm.reset();
  this.edit = false;
}

onUpdate() {
  const recipe: RecipeItem = this.recipeForm.value;
      this.http.put('http://localhost:8181/api/recipes', recipe).subscribe(()=>{
        Swal.fire({
          icon:"success",
          title:"Recipe Updated Successfully",
          showConfirmButton: false,
          timer: 1000
        });
        this.getAllRecipes();
        this.clear();
      });
}


}