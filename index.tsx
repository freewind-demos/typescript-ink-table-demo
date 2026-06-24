import React, { FC } from 'react'
import { Box, Newline, render, Text } from 'ink'
import Table from 'ink-table'

const rows = [
  { pkg: 'ink-tab', purpose: 'tab', support: 'Ink 4/5/6' },
  { pkg: 'ink-select-input', purpose: 'single select', support: 'Ink 5+' },
  { pkg: 'ink-multi-select', purpose: 'multi select', support: 'old package' },
  { pkg: 'ink-table', purpose: 'table', support: 'Ink 3+' },
  { pkg: 'ink-progress-bar', purpose: 'progress', support: 'old package' },
]

const App: FC = () => {
  return (
    <Box flexDirection="column">
      <Text color="cyan">ink-table demo</Text>
      <Text color="gray">静态对象数组直接渲染成表格</Text>
      <Newline />
      <Table data={rows} />
    </Box>
  )
}

render(<App />)
