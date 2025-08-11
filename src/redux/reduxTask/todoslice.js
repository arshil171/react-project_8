import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

// Fetch products
export const fetchProducts = createAsyncThunk(
  "fetchProductData",
  async () => {
    const response = await axios.get("http://localhost:3000/items");
    console.log(response.data, "data");
    return response.data;
  }
);

// Add item (pass data as argument)
export const addItem = createAsyncThunk(
  "addItem",
  async (todo) => {
    const response = await axios.post('http://localhost:3000/items', todo);
    return response.data; // MUST return data
  }
);

// delete item
export const deleteItem = createAsyncThunk(
  "deleteItem",
  async (id) => {

    const response = await axios.delete(`http://localhost:3000/items/${id}`)
    console.log(response, "data")
    return id
  }
)

// update item
export const updateItem = createAsyncThunk(
  "updateItem",
  async ({ id, updateData }) => {
    // console.log(editIndex)
    const response = await axios.put(`http://localhost:3000/items/${id}`, updateData)
    return response.data
  }
)

// complate Task 

export const complateItem = createAsyncThunk(
  "complateItem" , 
  async ({id , status}) =>{
    const response = await axios.patch(`http://localhost:3000/items/${id}` , {
      completed : !status
    })
    return response.data;
  }
)

const initialState = {
  todo: [],
  taskData: {},
  id: "",
  editIndex: ""
};

export const todoSlice = createSlice({
  name: "todoData",
  initialState,
  reducers: {
    addTodo: (state, action) => {
      state.todo = [...state.todo, action.payload];
    },
    completeTask: (state, action) => {
      const task = state.todo.find(item => item.id === action.payload);
      if (task) {
        task.completed = !task.completed;
      }
     
    }

  },
  extraReducers: (builder) => {

    builder
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.todo = [...action.payload];
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        console.error("Fetch products error:", action.error);
      });


    builder
      .addCase(addItem.fulfilled, (state, action) => {
        state.taskData = { ...action.payload };
      })
      .addCase(addItem.rejected, (state, action) => {
        console.error("Add item error:", action.error);
      });

    builder
      .addCase(deleteItem.fulfilled, (state, action) => {
        state.todo = state.todo.filter(item => item.id != action.payload)
        console.log(state.id)
      })
      .addCase(deleteItem.rejected, (state, action) => {
        console.log("delete item error", action.error)
      })

    builder
      .addCase(updateItem.fulfilled, (state, action) => {
        state.todo = state.todo.map((item, i) =>
          i === action.payload.editIndex ? action.payload.inputText : item
        );
      })
      .addCase(updateItem.rejected, (state, action) => {
        console.log("update error", action.error)
      })

     builder 
     .addCase(complateItem.fulfilled , (state , action )=>{
        const index = state.todo.findIndex(item => item.id === action.payload.id)
        if(index !== -1){
          state.todo[index] = action.payload
        }
     }) 
  },
});

// Action creators
export const { addTodo , completeTask } = todoSlice.actions;

export default todoSlice.reducer;
