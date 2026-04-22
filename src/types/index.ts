export type AppRole = 'LEAD_ADMIN' | 'BOYS_ADMIN' | 'GIRLS_ADMIN'
export type UserRole = AppRole | 'STUDENT'
export type Gender = 'MALE' | 'FEMALE'
export type MealType = 'BREAKFAST' | 'LUNCH' | 'DINNER'
export type Block = 'A' | 'B' | 'C' | 'D'

export interface RoomAssignment {
	roomId: string
	block: Block
	floorNumber: number
	roomNumber: number
	bedNumber: number
	mealTypesIncludedInPrice: MealType[]
}

export interface AuthUser {
	id: string
	role: AppRole
	name: string
	surname: string
	email: string
	studentIdentifier: string | null
	gender: Gender | null
	roomAssignment: RoomAssignment | null
}

export interface UserSummary {
	id: string
	role: UserRole
	name: string
	surname: string
	email: string
	studentIdentifier: string | null
	gender: Gender | null
}

export interface LoginCredentials {
	email: string
	password: string
}

export interface LoginResponse {
	token: string
}

export interface StudentCreatePayload {
	name: string
	surname: string
	email: string
	studentIdentifier?: string
	gender: Gender
}

export interface AdminUpdatePayload {
	name: string
	surname: string
	email: string
}

export interface Floor {
	id: string
	block: Block
	floorNumber: number
	active: boolean
}

export interface DormRegistrationMealOption {
	mealType: MealType
	available: boolean
	includedInPrice: boolean
}

export interface DormRegistrationSettings {
	startDate: string
	endDate: string
	activeNow: boolean
	mealOptions: DormRegistrationMealOption[]
}

export interface DormRegistrationSettingsPayload {
	startDate: string
	endDate: string
	mealOptions: DormRegistrationMealOption[]
}

export interface UploadedFile {
	fileName: string
	url: string
	contentType: string
	size: number
}

export interface PostComment {
	id: string
	parentCommentId: string | null
	authorName: string
	authorRole: UserRole
	content: string
	createdAt: string
	replies: PostComment[]
}

export interface Post {
	id: string
	title: string
	description: string
	audience: string
	photoUrls: string[]
	createdAt: string
	createdBy: string
	comments: PostComment[]
}

export interface CreatePostPayload {
	title: string
	description: string
	photoUrls?: string[]
}

export interface CreateCommentPayload {
	content: string
	parentCommentId?: string | null
}

export interface MealSlot {
	id: string
	mealType: MealType
	slotDate: string
	startTime: string
	endTime: string
	freePlaces: number
	available: boolean
	active: boolean
}

export interface MealSlotBatchPayload {
	slotDate: string
	mealType: MealType
	startTime: string
	slotCount: number
	durationMinutes: number
	capacity: number
}

export interface MealSlotUpdatePayload {
	startTime?: string
	endTime?: string
	capacity?: number
	active?: boolean
}

export interface MealRegistrationRule {
	mealType: MealType
	genderScope: Gender
	registrationDate: string
	active: boolean
}

export interface MealRegistrationRulePayload {
	registrationDate: string
	mealType: MealType
	active: boolean
}

export interface ImportStudentsResponse {
	importedCount: number
	students: UserSummary[]
}
export interface PaginatedResponse<T> {
	content: T[]
	page: number
	size: number
	totalElements: number
	totalPages: number
	first: boolean
	last: boolean
}

export interface ChangePasswordPayload {
	password: string
	newPassword: string
	repeatNewPassword: string
}
