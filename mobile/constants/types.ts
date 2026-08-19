// Interface for books fetched from API
export interface Books {
  _id: string;
  caption: string;
  title: string;
  rating: number;
  image: string;
  user:{
    username: string;
    profileImage: string;
  }
  createdAt: string;
  updatedAt: string;
}

// Interface of the user details logged in to the application
export interface User {
  email: string;
  username: string;
  profileImage: string;
  createdAt:string
}
