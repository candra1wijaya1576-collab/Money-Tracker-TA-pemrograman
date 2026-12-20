
<script setup>
import {
  Wallet,
  TrendingUp,
  TrendingDown,
  PiggyBank
} from 'lucide-vue-next'

import StatCard from '../components/StatCard.vue'

const stats = [
  {
    title: 'Total Balance',
    amount: 'Rp 8.500.000',
    description: 'Current available balance',
    icon: Wallet,
    color: 'blue'
  },
  {
    title: 'Total Income',
    amount: 'Rp 12.000.000',
    description: 'This month',
    icon: TrendingUp,
    color: 'green'
  },
  {
    title: 'Total Expense',
    amount: 'Rp 3.500.000',
    description: 'This month',
    icon: TrendingDown,
    color: 'red'
  },
  {
    title: 'Total Savings',
    amount: 'Rp 8.500.000',
    description: 'Income minus expense',
    icon: PiggyBank,
    color: 'purple'
  }
]

const transactions = [
  {
    name: 'Gaji Bulanan',
    category: 'Salary',
    date: '01 Dec 2026',
    amount: '+ Rp 5.000.000',
    type: 'income'
  },
  {
    name: 'Belanja Bulanan',
    category: 'Shopping',
    date: '03 Dec 2026',
    amount: '- Rp 750.000',
    type: 'expense'
  },
  {
    name: 'Transportasi',
    category: 'Transport',
    date: '05 Dec 2026',
    amount: '- Rp 250.000',
    type: 'expense'
  },
  {
    name: 'Freelance',
    category: 'Additional Income',
    date: '08 Dec 2026',
    amount: '+ Rp 1.500.000',
    type: 'income'
  }
]
</script>

<template>
  <div class="dashboard">

    <section class="welcome-section">
      <div>
        <h1>Financial Overview</h1>
        <p>Here's what's happening with your money.</p>
      </div>

      <button class="primary-button">
        + Add Transaction
      </button>
    </section>

    <section class="stats-grid">
      <StatCard
        v-for="stat in stats"
        :key="stat.title"
        v-bind="stat"
      />
    </section>

    <section class="content-grid">
      <div class="panel">
        <div class="panel-header">
          <div>
            <h3>Recent Transactions</h3>
            <p>Your latest financial activities</p>
          </div>

          <router-link to="/transactions">
            View All
          </router-link>
        </div>

        <div
          v-for="item in transactions"
          :key="item.name"
          class="transaction-row"
        >
          <div class="transaction-info">
            <div class="transaction-icon">
              {{ item.type === 'income' ? '↙' : '↗' }}
            </div>

            <div>
              <strong>{{ item.name }}</strong>
              <small>{{ item.category }} · {{ item.date }}</small>
            </div>
          </div>

          <strong :class="item.type">
            {{ item.amount }}
          </strong>
        </div>
      </div>

      <div class="panel budget-panel">
        <h3>Monthly Budget</h3>
        <p>Track your spending limit</p>

        <h2>Rp 3.500.000</h2>
        <small>of Rp 5.000.000</small>

        <div class="progress-track">
          <div class="progress-value"></div>
        </div>

        <div class="budget-footer">
          <span>70% used</span>
          <span>30% remaining</span>
        </div>
      </div>
    </section>

  </div>
</template>
