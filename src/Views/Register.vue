<template>
  <div class="min-h-screen flex items-center justify-center bg-gray-100">
    <div class="bg-white w-full max-w-md p-8 rounded-2xl shadow-lg">
     
      <h1 class="text-2xl font-bold text-center text-gray-800 mb-6">
        Create Account
      </h1>

 
      <form @submit.prevent="register" class="space-y-4">
        <div>
          <label class="block text-gray-600 mb-1">Email</label>
          <input
            type="email"
            v-model="email"
            required
            class="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
            placeholder="Enter your email"
          />
        </div>
        
        <div>
          <label class="block text-gray-600 mb-1">Password</label>
          <input
            type="password"
            v-model=" password "
            required
            class="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
            placeholder="Create a password"
          />
        </div>
      
        <div>
          <label class="block text-gray-600 mb-1">Confirm Password</label>
          <input
            type="password"
            v-model="confirm_Password"
            required
            class="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
            placeholder="Confirm your password"
          />
        </div>


        <div class="text-red-950">
            {{ error_message  }}
        </div>
       

        <button
          type="submit"
          class="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2 rounded-lg transition"
        >
          Register
        </button>
        <p>
       have an account?
      <router-link to="/login" class="text-blue-500 underline">Back to login</router-link>
    </p>
      </form>

      <p class="text-center text-gray-500 text-sm mt-6">
        © 2026 Programming Hub
      </p>
    </div>
  </div>
</template>


<script setup>
import { ref } from 'vue';
import  {Auth}  from '@/firebase/config'
import { useRouter } from 'vue-router';
import { createUserWithEmailAndPassword } from "firebase/auth";

const router = useRouter();
  const email = ref("");
  const password = ref("");
  const confirm_Password = ref("");

  const error_message = ref("")
  const register = async () =>{

     if(email.value == null){
        error_message.value = "please Enter a vaild Email:"
        return;
     }
     if(password.value == null){
        error_message.value = "please Enter a vaild password:"
        return;
     }
     if(password.value .length <= 6){
        error_message.value = "password should be at least 6 characters"
        return;
     }
     if(password.value != confirm_Password.value){
        error_message.value = "password should  equal confirm_Password"
        return;
     }



   await createUserWithEmailAndPassword(Auth,email.value,password.value);
   router.push('/home');
  }
</script>

<style  scoped>

</style>