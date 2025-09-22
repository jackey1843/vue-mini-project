interface student {
  full_name: string;
  join_time: string;
  original_full_avatar_url: string;
  phone_number: string;
  score: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  [property: string]: any;
}