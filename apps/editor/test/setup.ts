// Points the server code at the throwaway test database before anything reads the settings.
import { URL_UNIT } from '../../../packages/db/test/util'
process.env.DATABASE_URL = URL_UNIT
process.env.BETTER_AUTH_SECRET = 'test-secret-only-for-automated-tests-000'
process.env.BETTER_AUTH_URL = 'http://localhost:3000'
delete process.env.RESEND_API_KEY
export { available, newUser } from '../../../packages/db/test/util'
