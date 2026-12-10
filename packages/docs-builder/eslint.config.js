import { defineConfig, globalIgnores } from 'eslint/config'
import commonConfig from '../../eslint-config-common.mjs'

export default defineConfig([globalIgnores(['dist/', 'docs/']), ...commonConfig])
