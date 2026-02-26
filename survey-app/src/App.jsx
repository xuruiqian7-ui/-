import { useState } from 'react'
import { createClient } from '@supabase/supabase-js'
import './App.css'

// 初始化 Supabase 客戶端 (抓取環境變數)
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY
const supabase = createClient(supabaseUrl, supabaseAnonKey)

function App() {
  const [formData, setFormData] = useState({ name: '', rating: 5, comment: '' })
  const [status, setStatus] = useState('') // 用來顯示送出狀態

  // 處理表單輸入改變
  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData({ ...formData, [name]: value })
  }

  // 處理表單送出 (寫入資料庫的核心)
  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('送出中...')

    // 🚀 將資料射向 Supabase 的 survey_responses 資料表
    const { error } = await supabase
      .from('survey_responses')
      .insert([
        { 
          name: formData.name, 
          rating: parseInt(formData.rating), 
          comment: formData.comment 
        }
      ])

    if (error) {
      console.error('寫入錯誤:', error)
      setStatus('發生錯誤，請重試！')
    } else {
      setStatus('✅ 問卷送出成功！謝謝你！')
      setFormData({ name: '', rating: 5, comment: '' }) // 清空表單
    }
  }

  return (
    <div className="card">
      <h2>課程滿意度調查</h2>
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: '15px' }}>
          <label>你的名字：</label><br />
          <input 
            type="text" name="name" required
            value={formData.name} onChange={handleChange} 
          />
        </div>
        
        <div style={{ marginBottom: '15px' }}>
          <label>課程評分 (1-5)：</label><br />
          <input 
            type="number" name="rating" min="1" max="5" required
            value={formData.rating} onChange={handleChange} 
          />
        </div>

        <div style={{ marginBottom: '15px' }}>
          <label>想說的話：</label><br />
          <textarea 
            name="comment" rows="4" style={{ width: '100%' }}
            value={formData.comment} onChange={handleChange} 
          ></textarea>
        </div>

        <button type="submit">送出問卷</button>
      </form>
      {status && <p style={{ color: '#ff4081', marginTop: '20px' }}>{status}</p>}
    </div>
  )
}

export default App