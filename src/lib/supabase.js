import { createClient } from "@supabase/supabase-js"

const supabaseUrl = "https://xjitgjfjdakhnmhpaivr.supabase.co"
const supabaseKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InhqaXRnamZqZGFraG5taHBhaXZyIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzkzNDA2ODcsImV4cCI6MjA5NDkxNjY4N30.QfbcviK4yFTkFW_ejuf-PNAatA8gGXTb8t1_yN0ftVY"

export const supabase = createClient(
  supabaseUrl,
  supabaseKey
)