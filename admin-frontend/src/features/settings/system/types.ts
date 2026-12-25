export type SystemParams = {
  id: number;
  kefu: string;
  appeal: string;
  telegram: string;
  chat_script: string | null;
  chat_script_2: string | null;
  chat_name: string | null;
  chat_name_2: string | null;
  tymoney: string;
  regswitch: number;
  tbswitch: number;
  footertext: string;
  checkin_notify: string;
};
export type SystemParamsResponse = { status: boolean; data: SystemParams; };
