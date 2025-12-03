<script setup lang="ts">
import { getUpdateRoomInfo } from "@/views/operation/updateRoomInfo/utils/hook";
import { hasPerms } from "@/utils/auth";
import { PureTableBar } from "@/components/RePureTableBar";
import { ref } from "vue";
import PureTable from "@pureadmin/table";

defineOptions({
  name: "UpdateRoomInfo"
});
const tableRef = ref();
const {
  loading,
  dataList,
  columns,
  pagination,
  onSearch,
  openDialog,
  pass,
  handleCurrentChange,
  handleSizeChange
} = getUpdateRoomInfo();

function onFullscreen() {
  // 重置表格高度
  tableRef.value.setAdaptive();
}
</script>

<template>
  <div class="main">
    <PureTableBar
      title="房间修改资料审核"
      :columns="columns"
      :isExpandAll="false"
      :tableRef="tableRef?.getTableRef()"
      @refresh="onSearch"
      @fullscreen="onFullscreen"
    >
      <template v-slot="{ size, dynamicColumns }">
        <pure-table
          ref="tableRef"
          adaptive
          :adaptiveConfig="{ offsetBottom: 45 }"
          align-whole="center"
          row-key="id"
          showOverflowTooltip
          table-layout="auto"
          :loading="loading"
          :size="size"
          :data="dataList"
          :columns="dynamicColumns"
          :header-cell-style="{
            background: 'var(--el-fill-color-light)',
            color: 'var(--el-text-color-primary)'
          }"
          :pagination="{ ...pagination, size }"
          @page-size-change="handleSizeChange"
          @page-current-change="handleCurrentChange"
        >
          <template #operation="{ row }">
            <el-popconfirm
              v-if="hasPerms('updateRoomInfo:pass:btn') && row.status == 0"
              :title="`是否确认通过${row.room_id}的这条资料`"
              @confirm="pass(row)"
            >
              <template #reference>
                <el-button
                  class="reset-margin"
                  link
                  type="primary"
                  :size="size"
                >
                  通过
                </el-button>
              </template>
            </el-popconfirm>
            <el-button
              v-if="hasPerms('updateRoomInfo:refuse:btn') && row.status == 0"
              class="reset-margin"
              link
              type="primary"
              :size="size"
              @click="openDialog(row)"
            >
              不通过
            </el-button>
          </template>
        </pure-table>
      </template>
    </PureTableBar>
  </div>
</template>

<style scoped lang="scss"></style>
