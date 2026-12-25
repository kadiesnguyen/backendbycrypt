<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

/**
 * /chat offers two support desks: chat_script/chat_name = CSKH 1, *_2 = CSKH 2.
 * An empty name falls back to the client's translated "CSKH 1/2" label.
 */
return new class extends Migration
{
    private const CSKH_1 = '<script src="https://plugin-code.salesmartly.com/js/project_949288_937069_1798173834.js"></script>';

    private const CSKH_2 = '<script src="https://plugin-code.salesmartly.com/js/project_784430_811582_1784815744.js"></script>';

    public function up(): void
    {
        if (! Schema::hasTable('tw_config') || Schema::hasColumn('tw_config', 'chat_script_2')) {
            return;
        }

        Schema::table('tw_config', function (Blueprint $table) {
            $table->mediumText('chat_script_2')->nullable()->after('chat_script');
            $table->string('chat_name', 50)->charset('utf8mb4')->nullable()->after('chat_script_2');
            $table->string('chat_name_2', 50)->charset('utf8mb4')->nullable()->after('chat_name');
        });

        DB::table('tw_config')->where('id', 1)->update([
            'chat_script' => self::CSKH_1,
            'chat_script_2' => self::CSKH_2,
        ]);
    }

    public function down(): void
    {
        if (! Schema::hasTable('tw_config') || ! Schema::hasColumn('tw_config', 'chat_script_2')) {
            return;
        }

        // Before the split, chat_script held the desk that is now CSKH 2.
        DB::table('tw_config')->where('id', 1)->update(['chat_script' => DB::raw('chat_script_2')]);

        Schema::table('tw_config', function (Blueprint $table) {
            $table->dropColumn(['chat_script_2', 'chat_name', 'chat_name_2']);
        });
    }
};
