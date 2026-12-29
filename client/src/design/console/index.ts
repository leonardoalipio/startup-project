import type { Design } from '..'
import { Auth } from './Auth'
import { Shell } from './Shell'
import './theme.css'

export const design: Design = { id: 'console', label: 'Console', Shell, Auth }
