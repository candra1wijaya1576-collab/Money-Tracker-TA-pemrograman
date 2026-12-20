
<template>
  <div class="auth-container">
    <div class="auth-card">
      <h1>Welcome Back!</h1>
      <p>Login to your MoneyTrack account.</p>

      <form @submit.prevent>
        <label>Email Address</label>
        <input type="email" placeholder="Enter your email" />

        <label>Password</label>
        <input type="password" placeholder="Enter your password" />

        <button class="primary-button full-width">
          Sign In
        </button>
      </form>

      <p class="auth-link">
        Don't have an account?
        <router-link to="/register">Register</router-link>
      </p>
    </div>
  </div>
</template>
