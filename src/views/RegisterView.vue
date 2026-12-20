
<template>
  <div class="auth-container">
    <div class="auth-card">
      <h1>Create Account</h1>
      <p>Start managing your finances today.</p>

      <form @submit.prevent>
        <label>Full Name</label>
        <input type="text" placeholder="Enter your name" />

        <label>Email Address</label>
        <input type="email" placeholder="Enter your email" />

        <label>Password</label>
        <input type="password" placeholder="Create a password" />

        <button class="primary-button full-width">
          Create Account
        </button>
      </form>

      <p class="auth-link">
        Already have an account?
        <router-link to="/login">Login</router-link>
      </p>
    </div>
  </div>
</template>
