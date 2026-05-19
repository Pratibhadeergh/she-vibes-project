const { createClient } = require('@supabase/supabase-js')

const supabaseUrl = 'https://dmkldiejqyqxazsxckqm.supabase.co'

const supabaseKey = 'sb_publishable_u53e0z5ndBz3I327zGJvWQ_Mkv3Ntd5'

const supabase = createClient(supabaseUrl, supabaseKey)

async function insertRow() {
  const { data, error } = await supabase
    .from('Gut Feedback Engine')
    .insert([
      {
        name: 'Asha',
        email: 'asha@example.com'
      }
    ])

  if (error) {
    console.log('Error:', error)
  } else {
    console.log('Inserted:', data)
  }
}

insertRow()