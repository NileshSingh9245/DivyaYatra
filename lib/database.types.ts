export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string
          name: string
          phone: string | null
          role: 'user' | 'admin'
          avatar_url: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id: string
          name: string
          phone?: string | null
          role?: 'user' | 'admin'
          avatar_url?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          name?: string
          phone?: string | null
          role?: 'user' | 'admin'
          avatar_url?: string | null
          created_at?: string
          updated_at?: string
        }
      }
      site_settings: {
        Row: {
          id: string
          key: string
          value: Json
          description: string | null
          category: string
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          key: string
          value: Json
          description?: string | null
          category?: string
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          key?: string
          value?: Json
          description?: string | null
          category?: string
          created_at?: string
          updated_at?: string
        }
      }
      trips: {
        Row: {
          id: string
          title: string
          holy_place: string
          description: string | null
          start_date: string
          end_date: string
          duration: number
          price: number
          seat_limit: number
          seats_available: number
          thumbnail_url: string | null
          registration_open: boolean
          featured: boolean
          status: 'upcoming' | 'ongoing' | 'completed' | 'cancelled'
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          title: string
          holy_place: string
          description?: string | null
          start_date: string
          end_date: string
          duration: number
          price: number
          seat_limit: number
          seats_available: number
          thumbnail_url?: string | null
          registration_open?: boolean
          featured?: boolean
          status?: 'upcoming' | 'ongoing' | 'completed' | 'cancelled'
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          title?: string
          holy_place?: string
          description?: string | null
          start_date?: string
          end_date?: string
          duration?: number
          price?: number
          seat_limit?: number
          seats_available?: number
          thumbnail_url?: string | null
          registration_open?: boolean
          featured?: boolean
          status?: 'upcoming' | 'ongoing' | 'completed' | 'cancelled'
          created_at?: string
          updated_at?: string
        }
      }
      itinerary: {
        Row: {
          id: string
          trip_id: string
          day_number: number
          title: string
          description: string
          activities: Json | null
          created_at: string
        }
        Insert: {
          id?: string
          trip_id: string
          day_number: number
          title: string
          description: string
          activities?: Json | null
          created_at?: string
        }
        Update: {
          id?: string
          trip_id?: string
          day_number?: number
          title?: string
          description?: string
          activities?: Json | null
          created_at?: string
        }
      }
      pickup_points: {
        Row: {
          id: string
          trip_id: string
          location: string
          time: string
          address: string | null
          created_at: string
        }
        Insert: {
          id?: string
          trip_id: string
          location: string
          time: string
          address?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          trip_id?: string
          location?: string
          time?: string
          address?: string | null
          created_at?: string
        }
      }
      bookings: {
        Row: {
          id: string
          user_id: string
          trip_id: string
          pickup_point_id: string | null
          number_of_seats: number
          total_amount: number
          payment_proof_url: string | null
          transaction_id: string | null
          status: 'pending' | 'approved' | 'rejected' | 'cancelled'
          notes: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          trip_id: string
          pickup_point_id?: string | null
          number_of_seats?: number
          total_amount: number
          payment_proof_url?: string | null
          transaction_id?: string | null
          status?: 'pending' | 'approved' | 'rejected' | 'cancelled'
          notes?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          trip_id?: string
          pickup_point_id?: string | null
          number_of_seats?: number
          total_amount?: number
          payment_proof_url?: string | null
          transaction_id?: string | null
          status?: 'pending' | 'approved' | 'rejected' | 'cancelled'
          notes?: string | null
          created_at?: string
          updated_at?: string
        }
      }
      messages: {
        Row: {
          id: string
          trip_id: string
          user_id: string
          message: string
          is_announcement: boolean
          created_at: string
        }
        Insert: {
          id?: string
          trip_id: string
          user_id: string
          message: string
          is_announcement?: boolean
          created_at?: string
        }
        Update: {
          id?: string
          trip_id?: string
          user_id?: string
          message?: string
          is_announcement?: boolean
          created_at?: string
        }
      }
    }
  }
}
